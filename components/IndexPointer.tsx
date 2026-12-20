'use client'

import { useEffect, useRef, type ReactNode } from 'react'

const FINE = '(hover: hover) and (pointer: fine) and (min-width: 1280px)'
const STIFFNESS = 260
const DAMPING = 30

/**
 * The figure that follows the pointer over the work index. One panel holds
 * every project's figure in a strip and rolls to the row under the pointer.
 * With the keyboard, or with reduced motion, it opens in place beside the row.
 */
export function IndexPointer({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const element = panel.current
    const index = element?.parentElement?.querySelector<HTMLElement>('.index')
    if (!element || !index) return
    const fine = window.matchMedia(FINE)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    const rows = [...index.querySelectorAll<HTMLElement>('.index-row')]
    let x = 0
    let y = 0
    let vx = 0
    let vy = 0
    let tx = 0
    let ty = 0
    let frame = 0
    let last = 0
    let open = false

    const place = () => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }
    const step = (time: number) => {
      const dt = Math.min((time - last) / 1000, 0.032)
      last = time
      vx += (STIFFNESS * (tx - x) - DAMPING * vx) * dt
      vy += (STIFFNESS * (ty - y) - DAMPING * vy) * dt
      x += vx * dt
      y += vy * dt
      place()
      const resting = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.abs(vx) + Math.abs(vy) < 1
      frame = open && !resting ? requestAnimationFrame(step) : 0
    }
    const run = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(step)
    }
    const target = (px: number, py: number) => {
      const { offsetWidth: w, offsetHeight: h } = element
      // Stay in the right third, clear of the titles, and inside the margin.
      const right = window.innerWidth - w - 48
      tx = Math.min(Math.max(px + 40, window.innerWidth * 0.66), right)
      ty = Math.max(80, Math.min(py - h / 2, window.innerHeight - h - 16))
    }
    const show = (row: HTMLElement, px: number, py: number, follow: boolean) => {
      element.style.setProperty('--row', String(rows.indexOf(row)))
      target(px, py)
      if (!open || !follow) {
        x = tx
        y = ty
        vx = vy = 0
        place()
      }
      open = true
      element.dataset.open = ''
      if (follow) run()
    }
    const hide = () => {
      open = false
      delete element.dataset.open
    }
    const beside = (row: HTMLElement) => {
      const box = row.getBoundingClientRect()
      return [window.innerWidth, box.top + box.height / 2] as const
    }

    const onMove = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== 'mouse') return
      const row = (event.target as HTMLElement).closest<HTMLElement>('.index-row')
      if (!row) return hide()
      if (still.matches) show(row, ...beside(row), false)
      else show(row, event.clientX, event.clientY, true)
    }
    const onFocus = (event: FocusEvent) => {
      const link = event.target as HTMLElement
      if (!fine.matches || !link.matches('.index-title a:focus-visible')) return
      const row = link.closest<HTMLElement>('.index-row')
      if (row) show(row, ...beside(row), false)
    }
    index.addEventListener('pointermove', onMove)
    index.addEventListener('pointerleave', hide)
    index.addEventListener('focusin', onFocus)
    index.addEventListener('focusout', hide)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      index.removeEventListener('pointermove', onMove)
      index.removeEventListener('pointerleave', hide)
      index.removeEventListener('focusin', onFocus)
      index.removeEventListener('focusout', hide)
      window.removeEventListener('scroll', hide)
    }
  }, [])
  return (
    <div ref={panel} className="pointer-figure" aria-hidden="true">
      <div className="pointer-window">
        <div className="pointer-strip">{children}</div>
      </div>
    </div>
  )
}
