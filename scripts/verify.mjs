/**
 * Checks the static export in a real browser.
 *
 *   pnpm build && pnpm verify
 *
 * For every page at 360, 768, 1280 and 1920 px it records console output,
 * failed requests, horizontal overflow and axe violations, and saves a
 * full-page screenshot.
 * It then checks the keyboard path, the menu dialog, client-side navigation,
 * the page with JavaScript off, the reduced-motion version and scrolling at
 * 4x CPU throttle.
 *
 * Results go to docs/verification.json and docs/screenshots/.
 * It uses the installed Chrome, so no browser download is needed.
 */
import { spawn } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'

const PORT = 3021
const ORIGIN = `http://127.0.0.1:${PORT}`
const SHOTS = 'docs/screenshots'

const ROUTES = [
  ['home', '/'],
  ['work', '/work/'],
  ['work-meter-ocr', '/work/meter-ocr/'],
  ['work-achilles', '/work/achilles/'],
  ['work-lannotex', '/work/lannotex/'],
  ['work-svtr', '/work/svtr/'],
  ['work-echome', '/work/echome/'],
  ['work-finsentinel', '/work/finsentinel/'],
  ['work-no-final-save', '/work/no-final-save/'],
  ['writing', '/writing/'],
  ['writing-ctc-blank-frame-bug', '/writing/ctc-blank-frame-bug/'],
  ['about', '/about/'],
  ['elsewhere', '/elsewhere/'],
  ['now', '/now/'],
  ['skills', '/skills/'],
  ['404', '/no-such-page/'],
]

const WIDTHS = [
  [360, 780],
  [768, 1024],
  [1280, 800],
  [1920, 1080],
]

/** A full-page capture has no scroll position, so scroll-linked cards and numbers are shown settled. */
const SETTLED = `
  .index-card, .next-card, .project-art, .project-art *, .index-number .roll-digit, .stat-value .roll-digit,
  .block::before,
  .headline-number, .footer-name, .index-art { animation: none !important; }
  .card[data-reveal] { scale: none !important; }
  .card[data-reveal] > * { transform: none !important; }
`

const server = spawn(process.execPath, ['scripts/serve-export.mjs'], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: 'ignore',
})
await new Promise((resolve) => setTimeout(resolve, 800))

const browser = await chromium.launch({ channel: 'chrome' })
const report = { date: new Date().toISOString().slice(0, 10), pages: [], checks: {}, failures: [] }
const fail = (message) => {
  report.failures.push(message)
  console.log(`  FAIL ${message}`)
}

rmSync(SHOTS, { recursive: true, force: true })
mkdirSync(SHOTS, { recursive: true })

/** Console errors and warnings, page errors and failed requests for one page. */
function listen(page, allow404) {
  const messages = []
  page.on('console', (message) => {
    if (!['error', 'warning'].includes(message.type())) return
    if (allow404 && /404/.test(message.text())) return
    messages.push(`${message.type()}: ${message.text()}`)
  })
  page.on('pageerror', (error) => messages.push(`pageerror: ${error.message}`))
  page.on('response', (response) => {
    if (response.status() >= 400 && !allow404) messages.push(`${response.status()}: ${response.url()}`)
  })
  page.on('requestfailed', (request) => {
    // A prefetch that is dropped when the test moves on is not a failure of the page.
    if (request.failure()?.errorText === 'net::ERR_ABORTED') return
    messages.push(`requestfailed: ${request.url()}`)
  })
  return messages
}

/** Waits for fonts and for every time-based animation to finish. */
async function settle(page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    // An endless animation (the meter's pulse light) never finishes, so it is not waited for.
    const timed = document
      .getAnimations()
      .filter((a) => a.timeline instanceof DocumentTimeline && a.effect?.getTiming().iterations !== Infinity)
    await Promise.race([
      Promise.allSettled(timed.map((a) => a.finished)),
      new Promise((resolve) => setTimeout(resolve, 6000)),
    ])
  })
}

// 1. Every page at every width.
for (const [width, height] of WIDTHS) {
  const context = await browser.newContext({ viewport: { width, height }, colorScheme: 'light' })
  for (const [name, path] of ROUTES) {
    const page = await context.newPage()
    const messages = listen(page, name === '404')
    const response = await page.goto(ORIGIN + path, { waitUntil: 'networkidle' })
    await settle(page)
    const entry = { page: name, width, status: response.status(), console: messages }

    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      height: document.documentElement.scrollHeight,
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      // A big number, headline or card title wider than the box that clips it shows up cut off.
      clipped: [
        ...document.querySelectorAll(
          '.headline, .index-number, .hero-number, .stat-value, .index-title, .next-title, .project-head .page-title',
        ),
      ].flatMap((el) => {
        if (!el.getClientRects().length) return []
        let box = el
        while (box && !/clip|hidden/.test(getComputedStyle(box).overflowX)) box = box.parentElement
        if (!box) return []
        const style = getComputedStyle(box)
        const outer = box.getBoundingClientRect()
        const left = outer.left + parseFloat(style.borderLeftWidth)
        const right = outer.right - parseFloat(style.borderRightWidth)
        // Extent of what is drawn: text, and any box that clips its own contents (a roll
        // slot, the screen-reader-only copy) as that box, so hidden overflow is not counted.
        const content = { left: Infinity, right: -Infinity }
        const add = (rect) => {
          if (!rect.width) return
          content.left = Math.min(content.left, rect.left)
          content.right = Math.max(content.right, rect.right)
        }
        const range = document.createRange()
        const walk = (node) => {
          for (const child of node.childNodes) {
            if (child.nodeType === Node.TEXT_NODE && child.textContent.trim()) {
              range.selectNodeContents(child)
              add(range.getBoundingClientRect())
            } else if (child.nodeType === Node.ELEMENT_NODE && child.getClientRects().length) {
              if (getComputedStyle(child).overflowX === 'visible') walk(child)
              else add(child.getBoundingClientRect())
            }
          }
        }
        walk(el)
        // Past the box that clips it (cut off), or past its own box (into the next column).
        const own = el.getBoundingClientRect()
        const over = Math.max(content.right - Math.min(right, own.right), Math.max(left, own.left) - content.left)
        return over > 1 ? [`${el.className} "${el.textContent.trim().slice(0, 24)}" by ${Math.round(over)}px`] : []
      }),
    }))
    Object.assign(entry, metrics)

    const axe = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze()
    entry.axe = axe.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0].target.join(' ')}`)

    await page.addStyleTag({ content: SETTLED })
    await page.screenshot({ path: `${SHOTS}/${name}-${width}.jpg`, type: 'jpeg', quality: 60, fullPage: true })

    if (name !== '404' && entry.status !== 200) fail(`${name} ${width}: status ${entry.status}`)
    if (entry.console.length) fail(`${name} ${width}: console: ${entry.console.join(' | ')}`)
    if (entry.overflow > 0) fail(`${name} ${width}: overflows by ${entry.overflow}px`)
    if (entry.clipped.length) fail(`${name} ${width}: clipped: ${entry.clipped.join(' | ')}`)
    if (entry.h1 !== 1) fail(`${name} ${width}: ${entry.h1} h1 elements`)
    if (entry.axe.length) fail(`${name} ${width}: axe: ${entry.axe.join(' | ')}`)
    report.pages.push(entry)
    console.log(`${name} ${width}: axe ${entry.axe.length}, console ${entry.console.length}`)
    await page.close()
  }
  await context.close()
}

// 2. Keyboard path on the homepage at 1280.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle' })
  await settle(page)
  const stops = []
  let unmarked = 0
  for (let i = 0; i < 60; i += 1) {
    await page.keyboard.press('Tab')
    const stop = await page.evaluate(() => {
      const element = document.activeElement
      if (!element || element === document.body) return null
      const style = getComputedStyle(element)
      const box = element.getBoundingClientRect()
      return {
        label: (element.getAttribute('aria-label') || element.textContent || '').trim().slice(0, 40),
        ring: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 2,
        onScreen: box.bottom > 0 && box.top < window.innerHeight,
      }
    })
    if (!stop) break
    if (stops.length && stop.label === stops[0].label && stops.length > 3) break
    if (!stop.ring || !stop.onScreen) unmarked += 1
    stops.push(stop)
    if (i === 0) await page.screenshot({ path: `${SHOTS}/keyboard-skip-link-1280.jpg`, type: 'jpeg', quality: 60 })
    if (stop.label === 'Achilles') {
      await page.waitForTimeout(400)
      await page.screenshot({ path: `${SHOTS}/keyboard-index-focus-1280.jpg`, type: 'jpeg', quality: 60 })
    }
  }
  report.checks.keyboard = {
    stops: stops.length,
    first: stops[0]?.label,
    order: stops.map((s) => s.label),
    withoutVisibleFocus: unmarked,
  }
  if (stops[0]?.label !== 'Skip to content') fail('keyboard: the first stop is not the skip link')
  if (unmarked) fail(`keyboard: ${unmarked} stops without a visible focus ring on screen`)
  await context.close()
}

// 3. The menu at 360: a modal dialog that traps focus and gives it back.
{
  const context = await browser.newContext({ viewport: { width: 360, height: 780 } })
  const page = await context.newPage()
  const messages = listen(page, false)
  await page.goto(ORIGIN + '/work/', { waitUntil: 'networkidle' })
  await settle(page)
  const started = Date.now()
  await page.getByRole('button', { name: 'Menu' }).press('Enter')
  // Usable: the dialog is open and focus is on its Close button.
  await page.waitForFunction(() => document.activeElement?.closest('dialog.menu[open]'))
  const usable = Date.now() - started
  await page.waitForTimeout(160)
  await page.screenshot({ path: `${SHOTS}/menu-opening-360.jpg`, type: 'jpeg', quality: 60 })
  // Set: every panel and word has arrived.
  await page.waitForFunction(() =>
    document.querySelector('dialog.menu').getAnimations({ subtree: true }).every((a) => a.playState === 'finished'),
  )
  const opened = Date.now() - started
  await page.waitForTimeout(200)
  await page.screenshot({ path: `${SHOTS}/menu-360.jpg`, type: 'jpeg', quality: 60 })
  const inside = []
  for (let i = 0; i < 10; i += 1) {
    await page.keyboard.press('Tab')
    inside.push(await page.evaluate(() => Boolean(document.activeElement?.closest('dialog.menu'))))
  }
  const state = await page.evaluate(() => {
    const dialog = document.querySelector('dialog.menu')
    return { modal: dialog.matches(':modal'), label: dialog.getAttribute('aria-label') }
  })
  await page.keyboard.press('Escape')
  await page.waitForTimeout(400)
  const returned = await page.evaluate(() => document.activeElement?.textContent?.trim())
  report.checks.menu = {
    usableInMs: usable,
    setInMs: opened,
    modal: state.modal,
    label: state.label,
    focusStaysInside: inside.every(Boolean),
    focusReturnsTo: returned,
    console: messages,
  }
  if (!state.modal) fail('menu: not a modal dialog')
  if (!inside.every(Boolean)) fail('menu: focus left the dialog')
  if (returned !== 'Menu') fail(`menu: focus returned to "${returned}"`)
  if (usable > 150) fail(`menu: took ${usable} ms to take focus`)
  if (opened > 1400) fail(`menu: took ${opened} ms to set`)
  await context.close()
}

// 4. Client-side navigation and the page transition.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  const messages = listen(page, false)
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle' })
  await settle(page)
  await page.evaluate(() => {
    window.__marker = true
    window.__transitions = 0
    // The named parts each transition animates, e.g. ::view-transition-group(title-achilles).
    window.__parts = []
    const start = document.startViewTransition.bind(document)
    document.startViewTransition = (...args) => {
      window.__transitions += 1
      const transition = start(...args)
      transition.ready
        .then(() => {
          const parts = document.getAnimations().map((a) => a.effect?.pseudoElement).filter(Boolean)
          window.__parts.push([location.pathname, [...new Set(parts)]])
        })
        .catch(() => {})
      return transition
    }
  })
  const visited = []
  for (const [label, expected] of [
    ['Work', '/work/'],
    ['Achilles', '/work/achilles/'],
    ['Writing', '/writing/'],
    ['About', '/about/'],
  ]) {
    await page.getByRole('link', { name: label, exact: true }).first().click()
    await page.waitForURL(`**${expected}`)
    // Part way through, the field of colour covers the screen.
    if (label === 'Work' || label === 'Achilles') {
      await page.waitForTimeout(label === 'Work' ? 260 : 420)
      await page.screenshot({ path: `${SHOTS}/transition-${label.toLowerCase()}-1280.jpg`, type: 'jpeg', quality: 60 })
    }
    await page.waitForTimeout(1300)
    visited.push(expected)
  }
  // The same through the menu, at desktop width.
  await page.getByRole('button', { name: 'Menu' }).click()
  await page.waitForTimeout(1300)
  await page.screenshot({ path: `${SHOTS}/menu-1280.jpg`, type: 'jpeg', quality: 60 })
  await page.locator('.menu-panel', { hasText: 'Writing' }).hover()
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${SHOTS}/menu-hover-1280.jpg`, type: 'jpeg', quality: 60 })
  await page.locator('.menu-panel', { hasText: 'Elsewhere' }).click()
  await page.waitForURL('**/elsewhere/')
  await page.waitForTimeout(1300)
  visited.push('/elsewhere/')
  await page.goBack()
  await page.waitForTimeout(1300)
  const state = await page.evaluate(() => ({
    samePage: window.__marker === true,
    transitions: window.__transitions,
    path: location.pathname,
    parts: window.__parts,
  }))
  // The Achilles card's title travels into the project page's head.
  const morph = state.parts.some(
    ([path, parts]) => path.startsWith('/work/achilles') && parts.some((part) => part.includes('title-achilles')),
  )
  report.checks.navigation = { visited, ...state, titleMorph: morph, console: messages }
  if (!state.samePage) fail('navigation: links caused full page loads')
  if (!morph) fail('navigation: the project title did not travel from the work index to its page')
  if (state.transitions < visited.length) fail(`navigation: ${state.transitions} view transitions`)
  if (messages.length) fail(`navigation: console: ${messages.join(' | ')}`)
  await context.close()
}

// 5. The homepage name is a calm heading, and the header wordmark shows from the top.
{
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  const page = await context.newPage()
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle' })
  await settle(page)
  const state = await page.evaluate(() => {
    const name = document.querySelector('.name')
    const mark = document.querySelector('.wordmark')
    return {
      nameFontSize: parseFloat(getComputedStyle(name).fontSize),
      wordmark: getComputedStyle(mark).visibility,
      opacity: getComputedStyle(mark).opacity,
    }
  })
  report.checks.name = state
  if (state.nameFontSize > 64) fail(`name: ${state.nameFontSize}px, larger than a heading`)
  if (state.wordmark !== 'visible' || state.opacity === '0') fail('name: the header wordmark is hidden on the homepage')
  await context.close()
}

// 6. Reduced motion: a designed still version.
for (const [width, height] of [
  [360, 780],
  [1280, 800],
]) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  const messages = listen(page, false)
  await page.goto(ORIGIN + '/', { waitUntil: 'load' })
  const moving = await page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => a.timeline instanceof DocumentTimeline && a.playState === 'running')
      .map((a) => a.animationName || 'transition'),
  )
  // The hero illustration rests on its last frame: the reading is shown, the tokens struck.
  const reading = await page.evaluate(() => {
    const result = document.querySelector('.meter-art .meter-result')
    const strike = document.querySelector('.meter-art .meter-strike')
    if (!result || !strike) return { opacity: 'missing' }
    return {
      opacity: getComputedStyle(result).opacity,
      transform: getComputedStyle(result).transform,
      strikeOffset: getComputedStyle(strike).strokeDashoffset,
    }
  })
  await page.addStyleTag({ content: SETTLED })
  await page.screenshot({ path: `${SHOTS}/reduced-motion-home-${width}.jpg`, type: 'jpeg', quality: 60, fullPage: true })
  report.checks[`reducedMotion${width}`] = { runningAnimationsAtLoad: moving, reading, console: messages }
  if (moving.length) fail(`reduced motion ${width}: animations run at load: ${moving.join(', ')}`)
  if (reading.opacity !== '1') fail(`reduced motion ${width}: the reading is not shown`)
  await context.close()
}

// 7. JavaScript off: everything is still there.
for (const [width, height] of [
  [360, 780],
  [1280, 800],
]) {
  const context = await browser.newContext({ viewport: { width, height }, javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto(ORIGIN + '/', { waitUntil: 'load' })
  await page.waitForTimeout(3500)
  await page.screenshot({ path: `${SHOTS}/no-js-home-${width}.jpg`, type: 'jpeg', quality: 60 })
  const text = (await page.locator('main').textContent()) ?? ''
  const present = ['Lourdu', '23×', '4777.1', 'Meter OCR', 'Lannotex', 'SVTR engines', 'Achilles', 'b.lourdhuraju1234@gmail.com'].filter(
    (word) => !text.includes(word),
  )
  report.checks[`noJs${width}`] = { missing: present }
  if (present.length) fail(`no JS ${width}: missing ${present.join(', ')}`)
  await context.close()
}

// 8. Scrolling at 4x CPU throttle on a 360 px screen, as a stand-in for a mid-range phone.
{
  const context = await browser.newContext({
    viewport: { width: 360, height: 780 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  const page = await context.newPage()
  const client = await context.newCDPSession(page)
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle' })
  await settle(page)
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  const gaps = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const list = []
        const end = document.documentElement.scrollHeight - window.innerHeight
        const start = performance.now()
        let last = start
        const tick = (now) => {
          list.push(now - last)
          last = now
          const progress = (now - start) / 4000
          window.scrollTo(0, end * Math.min(progress, 1))
          if (progress < 1) requestAnimationFrame(tick)
          else resolve(list.slice(1))
        }
        requestAnimationFrame(tick)
      }),
  )
  const sorted = [...gaps].sort((a, b) => a - b)
  const at = (q) => Number(sorted[Math.floor(q * (sorted.length - 1))].toFixed(1))
  const late = gaps.filter((gap) => gap > 34).length
  report.checks.throttledScroll = {
    frames: gaps.length,
    medianMs: at(0.5),
    p95Ms: at(0.95),
    worstMs: at(1),
    framesOver34Ms: late,
  }
  if (late / gaps.length > 0.05) fail(`throttled scroll: ${late} of ${gaps.length} frames took over 34 ms`)
  await context.close()
}

await browser.close()
server.kill()
writeFileSync('docs/verification.json', `${JSON.stringify(report, null, 2)}\n`)
console.log(report.failures.length ? `\n${report.failures.length} failures` : '\nAll checks passed')
process.exit(report.failures.length ? 1 : 0)
