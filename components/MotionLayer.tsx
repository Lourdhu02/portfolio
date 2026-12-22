'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import { motionValue, springValue, styleEffect, type MotionValue } from 'motion'

/*
 * The site's physical layer, on Motion (formerly Framer Motion) and Lenis.
 * Everything here is progressive: without JavaScript, or with reduced motion,
 * none of it runs and the page is exactly the server's.
 *
 * 1. Scroll is smoothed by Lenis, so the CSS scroll timelines (drawings,
 *    numbers, the band) glide instead of stepping.
 * 2. A whole-card link answers the pointer: it tilts towards it on springs,
 *    lifts towards the reader, a soft light follows the pointer, and the
 *    shapes in its drawing drift at their own depth.
 * 3. Buttons are magnetic: they lean towards the pointer and spring back.
 * 4. Cards below the fold grow up into place as they arrive, their contents
 *    rising inside them, on springs, a beat apart across a row, as native
 *    animations on the compositor. Text never fades, so its contrast never drops.
 *
 * It is one component with delegated listeners, so every card on every page
 * gets the same physics without each page opting in.
 */

const TILT = { stiffness: 170, damping: 18, mass: 0.7 }
const LIFT = { stiffness: 260, damping: 24, mass: 0.8 }
const DRIFT = { stiffness: 90, damping: 16, mass: 1 }
const PULL = { stiffness: 220, damping: 15, mass: 0.5 }

/** Cards that answer the pointer: every whole-card link, and the hero's drawing. */
const RESPONSIVE = '.card:has(.card-cover), .card-art'
const MAGNETIC = '.try-go, .replay, .read-again, .menu-button, .card-links .line-link, .copy-email'

type Rig = {
  rx: MotionValue<number>
  ry: MotionValue<number>
  z: MotionValue<number>
  mx: MotionValue<number>
  my: MotionValue<number>
  glow: MotionValue<number>
}

type Pull = { x: MotionValue<number>; y: MotionValue<number> }

const rigs = new WeakMap<HTMLElement, Rig>()
const pulls = new WeakMap<HTMLElement, Pull>()

/** Springs for one card, created the first time the pointer reaches it. */
function rigFor(card: HTMLElement): Rig {
  const known = rigs.get(card)
  if (known) return known
  const rig: Rig = {
    rx: motionValue(0),
    ry: motionValue(0),
    z: motionValue(0),
    mx: motionValue(0),
    my: motionValue(0),
    glow: motionValue(0),
  }
  styleEffect(card, {
    transformPerspective: motionValue(1100),
    rotateX: springValue(rig.rx, TILT),
    rotateY: springValue(rig.ry, TILT),
    z: springValue(rig.z, LIFT),
    '--mx': springValue(rig.mx, DRIFT),
    '--my': springValue(rig.my, DRIFT),
    '--glow': springValue(rig.glow, LIFT),
  })
  rigs.set(card, rig)
  return rig
}

function pullFor(el: HTMLElement): Pull {
  const known = pulls.get(el)
  if (known) return known
  const pull = { x: motionValue(0), y: motionValue(0) }
  styleEffect(el, { x: springValue(pull.x, PULL), y: springValue(pull.y, PULL) })
  pulls.set(el, pull)
  return pull
}

/** Tilt, lift, light and drift for a card under the pointer at (x, y). */
function aim(card: HTMLElement, x: number, y: number) {
  const box = card.getBoundingClientRect()
  const px = Math.min(Math.max((x - box.left) / box.width, 0), 1)
  const py = Math.min(Math.max((y - box.top) / box.height, 0), 1)
  // Large cards tilt less, so their far edges never swing far.
  const max = Math.min(7, (7 * 420) / Math.max(box.width, box.height))
  const rig = rigFor(card)
  rig.rx.set((0.5 - py) * 2 * max)
  rig.ry.set((px - 0.5) * 2 * max)
  rig.z.set(card.matches('.card-art') ? 10 : 28)
  rig.mx.set((px - 0.5) * 2)
  rig.my.set((py - 0.5) * 2)
  rig.glow.set(1)
  card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`)
  card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`)
}

function rest(card: HTMLElement | null) {
  const rig = card && rigs.get(card)
  if (!rig) return
  for (const value of [rig.rx, rig.ry, rig.z, rig.mx, rig.my, rig.glow]) value.set(0)
}

function lean(el: HTMLElement, x: number, y: number) {
  const box = el.getBoundingClientRect()
  const dx = x - (box.left + box.width / 2)
  const dy = y - (box.top + box.height / 2)
  const pull = pullFor(el)
  pull.x.set(Math.max(-12, Math.min(12, dx * 0.3)))
  pull.y.set(Math.max(-8, Math.min(8, dy * 0.4)))
}

function release(el: HTMLElement | null) {
  const pull = el && pulls.get(el)
  if (!pull) return
  pull.x.set(0)
  pull.y.set(0)
}

/** The pointer physics, on delegated listeners. Returns its cleanup. */
function pointerPhysics(lenis: Lenis | null): () => void {
  let card: HTMLElement | null = null
  let magnet: HTMLElement | null = null
  let last: { x: number; y: number } | null = null

  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const target = event.target as Element | null
    last = { x: event.clientX, y: event.clientY }

    const nextCard = target?.closest?.<HTMLElement>(RESPONSIVE) ?? null
    if (nextCard !== card) {
      rest(card)
      card = nextCard
    }
    if (card) aim(card, event.clientX, event.clientY)

    const nextMagnet = target?.closest?.<HTMLElement>(MAGNETIC) ?? null
    if (nextMagnet !== magnet) {
      release(magnet)
      magnet = nextMagnet
    }
    if (magnet) lean(magnet, event.clientX, event.clientY)
  }

  const onLeave = () => {
    rest(card)
    release(magnet)
    card = null
    magnet = null
    last = null
  }

  // The page moves under a still pointer while scrolling: keep the card aimed.
  const onScroll = () => {
    if (!last) return
    const under = document.elementFromPoint(last.x, last.y)
    const nextCard = under?.closest<HTMLElement>(RESPONSIVE) ?? null
    if (nextCard !== card) {
      rest(card)
      card = nextCard
    }
    if (card) aim(card, last.x, last.y)
  }

  document.addEventListener('pointermove', onMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onLeave)
  if (lenis) lenis.on('scroll', onScroll)
  else window.addEventListener('scroll', onScroll, { passive: true })
  return () => {
    document.removeEventListener('pointermove', onMove)
    document.documentElement.removeEventListener('pointerleave', onLeave)
    if (!lenis) window.removeEventListener('scroll', onScroll)
    onLeave()
  }
}

/** The outer cards of the page: a card inside a card arrives with its parent. */
function outerCards(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('main .card')].filter(
    (card) => !card.parentElement?.closest('.card'),
  )
}

/**
 * A damped spring from 0 to 1 as a CSS linear() easing, so the reveal runs as
 * a native animation on the compositor (translate and scale), not on the main
 * thread. Same physics as Motion's springs: stiffness, damping, mass.
 */
function springEasing(stiffness: number, damping: number, mass: number) {
  const dt = 1 / 120
  let x = 0
  let v = 0
  let t = 0
  const points: number[] = []
  while (t < 3) {
    v += ((-stiffness * (x - 1) - damping * v) / mass) * dt
    x += v * dt
    t += dt
    points.push(x)
    if (t > 0.3 && Math.abs(x - 1) < 0.0005 && Math.abs(v) < 0.005) break
  }
  const step = Math.max(1, Math.round(points.length / 48))
  const samples = points.filter((_, i) => i % step === 0)
  return { easing: `linear(0, ${samples.map((n) => +n.toFixed(4)).join(', ')}, 1)`, duration: t * 1000 }
}

const RISE = springEasing(95, 17, 1)
const GROW = springEasing(140, 20, 1)
/** How far a card's contents sit below their place while it waits. */
const LOW = 72

const parts = (card: HTMLElement) => [...card.children] as HTMLElement[]

/**
 * Cards wholly below the fold wait, and as they come into view they grow up
 * from their bottom edge while their contents rise into place inside them, on
 * springs, a beat apart across a row. The card's own box never moves, and its
 * contents are clipped to it, so nothing ever covers what follows. Only
 * transform and scale animate, natively, so it all runs on the compositor.
 * Cards already on screen are left alone: nothing seen ever disappears.
 */
function reveals(): () => void {
  const fold = window.innerHeight
  const waiting = outerCards().filter((card) => card.getBoundingClientRect().top > fold)
  if (!waiting.length) return () => {}

  for (const card of waiting) {
    card.dataset.reveal = ''
    card.style.overflow = 'clip'
    card.style.transformOrigin = '50% 100%'
    card.style.scale = '0.94'
    for (const part of parts(card)) part.style.transform = `translateY(${LOW}px)`
  }

  const unwait = (card: HTMLElement) => {
    delete card.dataset.reveal
    observer.unobserve(card)
    card.style.scale = ''
    for (const part of parts(card)) part.style.transform = ''
  }
  const unclip = (card: HTMLElement) => {
    card.style.overflow = ''
    card.style.transformOrigin = ''
  }

  const show = (card: HTMLElement, delay: number) => {
    if (!('reveal' in card.dataset)) return
    unwait(card)
    const grow = card.animate([{ scale: '0.94' }, { scale: '1' }], {
      duration: GROW.duration,
      easing: GROW.easing,
      delay,
      fill: 'backwards',
    })
    const rises = parts(card).map((part, i) =>
      part.animate([{ transform: `translateY(${LOW}px)` }, { transform: 'none' }], {
        duration: RISE.duration,
        easing: RISE.easing,
        delay: delay + 60 + Math.min(i, 5) * 45,
        fill: 'backwards',
      }),
    )
    Promise.allSettled([grow, ...rises].map((animation) => animation.finished)).then(() => unclip(card))
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const arriving = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => {
          const ra = a.getBoundingClientRect()
          const rb = b.getBoundingClientRect()
          return Math.round(ra.top - rb.top) || ra.left - rb.left
        })
      arriving.forEach((card, i) => show(card, Math.min(i, 4) * 80))
    },
    { rootMargin: '0px 0px -6% 0px' },
  )
  for (const card of waiting) observer.observe(card)

  // A card reached by keyboard is shown at once, so its focus ring is never masked.
  const onFocus = (event: FocusEvent) => {
    const card = (event.target as Element | null)?.closest?.<HTMLElement>('[data-reveal]')
    if (!card) return
    unwait(card)
    unclip(card)
  }
  document.addEventListener('focusin', onFocus)

  return () => {
    observer.disconnect()
    document.removeEventListener('focusin', onFocus)
  }
}

let lenis: Lenis | null = null

export function MotionLayer() {
  const pathname = usePathname()

  // Smooth scroll and pointer physics, once for the whole visit.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.dataset.motion = ''

    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
    lenis = fine
      ? new Lenis({
          autoRaf: true,
          lerp: 0.085,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          prevent: (node) => !!node.closest('dialog'),
        })
      : null

    // The page holds still while the menu is open.
    const menus = new MutationObserver(() => {
      if (document.querySelector('dialog[open]')) lenis?.stop()
      else lenis?.start()
    })
    menus.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] })

    const stopPointer = fine ? pointerPhysics(lenis) : () => {}
    return () => {
      stopPointer()
      menus.disconnect()
      lenis?.destroy()
      lenis = null
      delete root.dataset.motion
    }
  }, [])

  // Each page: line Lenis up with where the router left the scroll, then stage the reveals.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let stop = () => {}
    const frame = requestAnimationFrame(() => {
      lenis?.resize()
      lenis?.scrollTo(window.scrollY, { immediate: true, force: true })
      stop = reveals()
    })
    return () => {
      cancelAnimationFrame(frame)
      stop()
    }
  }, [pathname])

  return null
}
