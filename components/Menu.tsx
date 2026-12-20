'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { NAV } from './nav'

/**
 * The small-screen menu. A native modal dialog: the page behind is inert,
 * Escape closes it and focus returns to the button. Without JavaScript the
 * button is a plain link to the same list in the footer.
 */
export function Menu({ email }: { email: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()
  const open = () => dialog.current?.showModal()
  const close = () => dialog.current?.close()
  /** Tab wraps inside the dialog, so focus never moves to the browser's own controls. */
  const wrap = (event: React.KeyboardEvent<HTMLDialogElement>) => {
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
        Menu
      </a>
      <dialog ref={dialog} className="menu" aria-label="Menu" onKeyDown={wrap}>
        <div className="menu-top">
          <Link className="menu-mark display" href="/" onClick={close}>
            Lourdhu Raju<span className="red">.</span>
          </Link>
          <button type="button" className="menu-button" onClick={close}>
            Close
          </button>
        </div>
        <nav aria-label="Menu">
          <ul className="menu-links">
            {NAV.map(({ label, href }, i) => (
              <li key={href}>
                <Link
                  href={href}
                  className="display"
                  style={{ '--i': i } as React.CSSProperties}
                  aria-current={pathname.startsWith(href) ? 'page' : undefined}
                  onClick={close}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="menu-foot">
          <a href={`mailto:${email}`}>{email}</a>
        </p>
      </dialog>
    </>
  )
}
