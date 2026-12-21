'use client'

import { useEffect, useRef } from 'react'

/**
 * A ring that trails the pointer and opens over anything that can be clicked,
 * with a word for what a click does. The system pointer stays visible: this
 * only adds to it. Only for a mouse or trackpad, and never with reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = ring.current
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || !fine.matches || still.matches) return

    let x = -100
    let y = -100
    let shownX = x
    let shownY = y
    let frame = 0
    const step = () => {
      shownX += (x - shownX) * 0.22
      shownY += (y - shownY) * 0.22
      element.style.transform = `translate3d(${shownX}px, ${shownY}px, 0)`
      frame = Math.abs(x - shownX) + Math.abs(y - shownY) > 0.3 ? requestAnimationFrame(step) : 0
    }
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      x = event.clientX
      y = event.clientY
      element.dataset.on = ''
      if (!frame) frame = requestAnimationFrame(step)
      const under = event.target as Element
      const target = under.closest?.('a[href], button, input, label, [data-cursor]') ?? under.closest?.('.index-row')
      // Over a field of colour the ring turns white so it never sinks into it.
      element.dataset.field = under.closest?.('.tone-red, .tone-blue, .tone-ink, .index-row, .site-footer, .menu') ? 'on' : ''
      const word =
        target?.getAttribute('data-cursor') ??
        (target?.closest('.index-row') ? 'Open' : target?.matches('a[href^="http"]') ? 'Visit' : '')
      element.dataset.state = target ? (target.matches('input') ? 'text' : 'link') : ''
      element.dataset.word = word
    }
    const onLeave = () => delete element.dataset.on
    document.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return <div ref={ring} className="cursor" aria-hidden="true" />
}
