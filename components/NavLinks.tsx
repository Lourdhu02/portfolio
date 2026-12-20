'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV } from './nav'

/** Marks the section you are in, so the nav shows where you are. */
export function NavLinks({ className, onNavigate }: { className: string; onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <>
      {NAV.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          className={className}
          aria-current={pathname.startsWith(href) ? 'page' : undefined}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
    </>
  )
}
