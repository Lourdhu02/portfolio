'use client'

import { useEffect } from 'react'

const COLOURS = ['blue', 'red'] as const

/**
 * The field of colour that sweeps between pages. CSS draws and moves it.
 * This picks its colour for each change of page, and marks the document as
 * navigated so the first-load animations do not play again.
 */
export function Sweep() {
  useEffect(() => {
    let turn = 0
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href]')
      if (!link || link.getAttribute('href')?.startsWith('#')) return
      const root = document.documentElement
      root.dataset.nav = ''
      // From the menu, the menu itself is the curtain, so no field is needed.
      if (link.closest('dialog.menu')) {
        root.dataset.sweep = 'menu'
        return
      }
      // A project carries its own colour into the change of page.
      const tone = link.closest<HTMLElement>('[data-tone]')?.dataset.tone
      root.dataset.sweep = tone ?? COLOURS[turn % COLOURS.length]
      turn += 1
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return <div className="sweep" aria-hidden="true" />
}
