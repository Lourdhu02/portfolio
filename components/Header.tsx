import Link from 'next/link'
import { ViewTransition } from 'react'
import { TRUTH } from '@/content/truth'
import { Menu } from './Menu'
import { NavLinks } from './NavLinks'

export function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="wordmark-clip">
          <ViewTransition name="wordmark" share="wordmark" default="none">
            <Link className="wordmark display" href="/" aria-label="Lourdhu Raju, home">
              Lourdhu Raju<span className="red">.</span>
            </Link>
          </ViewTransition>
        </div>
        <nav className="site-nav" aria-label="Main">
          <NavLinks className="nav-link" />
        </nav>
        <Menu email={TRUTH.identity.email} />
      </div>
    </header>
  )
}
