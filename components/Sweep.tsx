'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const COLOURS = ['blue', 'red'] as const

/** A file the browser opens itself (a PDF, an image, the sitemap), not a page of the site. */
const isFile = (pathname: string) => /\.(?!html?$)[a-z0-9]+$/i.test(pathname)

/** The link a click follows inside the site, or null when the click is not a change of page. */
function pageLink(event: MouseEvent): HTMLAnchorElement | null {
  if (event.defaultPrevented || event.button !== 0) return null
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null
  const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]')
  if (!link || link.hasAttribute('download')) return null
  if (link.target && link.target !== '_self') return null
  const href = link.getAttribute('href') ?? ''
  if (href.startsWith('#')) return null
  const url = new URL(link.href, location.href)
  if (url.origin !== location.origin || isFile(url.pathname)) return null
  // Same page: either a jump to a section or nothing at all.
  if (url.pathname === location.pathname) return null
  return link
}

/** Waits for the running view transition, if any, to finish. */
async function transitionDone() {
  const active = (document as Document & { activeViewTransition?: ViewTransition | null })
    .activeViewTransition
  if (active) {
    await active.finished.catch(() => {})
    return
  }
  const parts = document
    .getAnimations()
    .filter((a) => (a.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition'))
  await Promise.allSettled(parts.map((a) => a.finished))
}

/**
 * The field of colour that sweeps between pages. CSS draws and moves it.
 * This picks its colour for each change of page, and marks the document as
 * navigated so the first-load animations do not play again. The colour is
 * cleared once the change of page has finished, and on Back and Forward.
 */
export function Sweep() {
  const pathname = usePathname()

  useEffect(() => {
    let turn = 0
    const root = document.documentElement
    const onClick = (event: MouseEvent) => {
      const link = pageLink(event)
      if (!link) return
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
    // Back and Forward get the default field, not the colour of the last click.
    const onPopState = () => {
      delete root.dataset.sweep
    }
    document.addEventListener('click', onClick, true)
    window.addEventListener('popstate', onPopState)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  // After each change of page, clear the colour once the transition has played.
  useEffect(() => {
    let cancelled = false
    // Two frames: the transition's animations start after the new page is committed.
    requestAnimationFrame(() =>
      requestAnimationFrame(async () => {
        await transitionDone()
        if (!cancelled) delete document.documentElement.dataset.sweep
      }),
    )
    return () => {
      cancelled = true
    }
  }, [pathname])

  return <div className="sweep" aria-hidden="true" />
}
