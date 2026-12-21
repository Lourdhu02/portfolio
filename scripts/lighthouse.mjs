/**
 * Runs Lighthouse in its mobile form against the static export, with both
 * throttling methods, and writes a summary to docs/lighthouse.json.
 *
 *   pnpm build && pnpm lighthouse
 *
 * It uses the installed Chrome. Scores vary a little between runs and machines.
 */
import { spawn, spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const PORT = 3022
const ORIGIN = `http://127.0.0.1:${PORT}`
const PAGES = ['/', '/work/', '/work/meter-ocr/', '/work/lannotex/', '/work/svtr/', '/work/achilles/', '/writing/', '/writing/ctc-blank-frame-bug/', '/about/', '/elsewhere/']

const server = spawn(process.execPath, ['scripts/serve-export.mjs'], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: 'ignore',
})
await new Promise((resolve) => setTimeout(resolve, 800))

/**
 * Two throttling methods, same slow 4G and 4x CPU profile.
 * simulate: Lighthouse's default. It loads the page unthrottled and estimates.
 *   Against a local server every script arrives before the first paint, and the
 *   estimate then counts all of them as blocking the largest paint.
 * devtools: the throttling is really applied while the page loads.
 */
const METHODS = ['simulate', 'devtools']

const work = join(tmpdir(), `lighthouse-${process.pid}`)
mkdirSync(work, { recursive: true })
const results = []
for (const path of PAGES) {
  for (const method of METHODS) {
    const output = join(work, 'report.json')
    const run = spawnSync(
      process.execPath,
      [
        'node_modules/lighthouse/cli/index.js',
        ORIGIN + path,
        `--throttling-method=${method}`,
        '--output=json',
        `--output-path=${output}`,
        '--chrome-flags=--headless=new',
        '--quiet',
      ],
      { stdio: ['ignore', 'ignore', 'inherit'] },
    )
    if (run.status !== 0) {
      results.push({ page: path, method, error: `lighthouse exited with ${run.status}` })
      continue
    }
    const report = JSON.parse(readFileSync(output, 'utf8'))
    const score = (key) => Math.round(report.categories[key].score * 100)
    const seconds = (key) => Number((report.audits[key].numericValue / 1000).toFixed(2))
    const entry = {
      page: path,
      method,
      performance: score('performance'),
      accessibility: score('accessibility'),
      bestPractices: score('best-practices'),
      seo: score('seo'),
      fcpSeconds: seconds('first-contentful-paint'),
      lcpSeconds: seconds('largest-contentful-paint'),
      cls: Number(report.audits['cumulative-layout-shift'].numericValue.toFixed(3)),
      tbtMs: Math.round(report.audits['total-blocking-time'].numericValue),
    }
    results.push(entry)
    console.log(JSON.stringify(entry))
  }
}
server.kill()
rmSync(work, { recursive: true, force: true })
mkdirSync('docs', { recursive: true })
writeFileSync(
  'docs/lighthouse.json',
  `${JSON.stringify({ date: new Date().toISOString().slice(0, 10), lighthouse: JSON.parse(readFileSync('node_modules/lighthouse/package.json', 'utf8')).version, form: 'mobile', results }, null, 2)}\n`,
)
