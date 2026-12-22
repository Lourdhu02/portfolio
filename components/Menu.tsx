'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react'

export type MenuPanel = {
  label: string
  href: string
  /** A few words under the bar: what is behind the door. */
  note: string
  tone: 'red' | 'blue' | 'ink' | 'paper'
}

const trim = (path: string) => path.replace(/\/+$/, '')

/** "page" on the page itself, "true" anywhere inside its section, as ARIA asks. */
function current(pathname: string, href: string): 'page' | 'true' | undefined {
  const here = trim(pathname)
  const there = trim(href)
  if (here === there) return 'page'
  return here.startsWith(`${there}/`) ? 'true' : undefined
}

function Burger() {
  return (
    <span className="burger" aria-hidden="true">
      <i />
      <i />
    </span>
  )
}

/**
 * The menu: four fields of colour, one per section, that drop into place.
 * It is a native modal dialog, so the page behind is inert, Escape closes it
 * and focus returns to the button. Without JavaScript the button is a plain
 * link to the same list in the footer.
 */
export function Menu({
  name,
  email,
  resume,
  panels,
}: {
  name: string
  email: string
  /** The résumé PDF, already prefixed with the base path. */
  resume: string
  panels: MenuPanel[]
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const open = () => {
    delete dialog.current?.dataset.instant
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  /**
   * A link to another page leaves the menu open. The page changes behind it,
   * and the menu is then lifted away as part of the page transition.
   */
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.currentTarget.pathname === location.pathname) close()
  }
  useLayoutEffect(() => {
    const menu = dialog.current
    if (!menu?.open) return
    menu.dataset.instant = ''
    menu.close()
  }, [pathname])
  /** Tab wraps inside the dialog, so focus never moves to the browser's own controls. */
  const wrap = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return
    const stops = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button')
    const first = stops[0]
    const last = stops[stops.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
  return (
    <>
      <a
        className="menu-button"
        href="#site-index"
        role="button"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.preventDefault()
          open()
        }}
        onKeyDown={(event) => {
          if (event.key === ' ') {
            event.preventDefault()
            open()
          }
        }}
      >
        <span>Menu</span>
        <Burger />
      </a>
      <dialog ref={dialog} className="menu" aria-label="Menu" onKeyDown={wrap}>
        <div className="menu-bar">
          <Link className="menu-mark display" href="/" onClick={go}>
            {name}
            <span className="red">.</span>
          </Link>
          <button type="button" className="menu-button menu-close" onClick={close} autoFocus>
            <span>Close</span>
            <Burger />
          </button>
        </div>
        <nav className="menu-panels" aria-label="Sections">
          {panels.map(({ label, href, note, tone }, i) => (
            <Link
              key={href}
              href={href}
              className={`menu-panel menu-${tone}${tone === 'paper' ? '' : ` tone-${tone}`}`}
              style={{ '--i': i } as CSSProperties}
              aria-current={current(pathname, href)}
              onClick={go}
            >
              <span className="menu-note">{note}</span>
              <span className="menu-label display">
                <span>{label}</span>
              </span>
            </Link>
          ))}
        </nav>
        <p className="menu-strip tone-ink">
          <a href={`mailto:${email}`}>{email}</a>
          <span className="menu-strip-links">
            <Link href="/skills/" onClick={go} aria-current={current(pathname, '/skills/')}>
              Skills
            </Link>
            <Link href="/now/" onClick={go} aria-current={current(pathname, '/now/')}>
              Now
            </Link>
            <a href={resume}>Résumé (PDF)</a>
          </span>
        </p>
      </dialog>
    </>
  )
}
