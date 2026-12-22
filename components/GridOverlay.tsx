'use client'

import { useEffect } from 'react'

/** Press G (with Shift or Caps Lock too) to draw the column grid over the page. */
export function GridOverlay() {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // Autofill can send a keydown with no key.
      if (typeof event.key !== 'string' || event.key.toLowerCase() !== 'g' || event.repeat) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      // Typing a G into a field is typing, not a shortcut.
      const target = event.target instanceof Element ? event.target : null
      if (target?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return
      document.documentElement.toggleAttribute('data-grid')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <div className="grid-overlay grid" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}
