import Link from 'next/link'
import { TRUTH } from '@/content/truth'
import { basePath, withBase } from '@/lib/path'
import { buildDate } from '@/lib/site'
import { Clock } from './Clock'
import { NAV, PROFILES } from './nav'

export function Footer() {
  const { links, name } = TRUTH.identity
  return (
    <footer className="site-footer tone-ink">
      <div className="grid footer-grid">
        <p className="meta">
          <Clock />
        </p>
        <div className="body footer-lists">
          <nav aria-label="Site" id="site-index">
            <h2>Site</h2>
            <ul>
              {NAV.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
              <li>
                <Link href="/work/#open-source">Open source</Link>
              </li>
              <li>
                <Link href="/work/#courses">Courses</Link>
              </li>
              <li>
                <Link href="/now/">Now</Link>
              </li>
              <li>
                <a href={withBase(links.resume)}>Résumé (PDF)</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Elsewhere" className="footer-profiles">
            <h2>Elsewhere</h2>
            <ul>
              {PROFILES.map(({ name: label, href }) => (
                <li key={label}>
                  <a href={href} rel="me noreferrer">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="footer-print">
            <p>
              © {new Date(buildDate).getUTCFullYear()} {name}
            </p>
            <p>Last built {buildDate}</p>
            <p>Static site, no tracking</p>
            {/* The GitHub Pages build is the only one served under a base path. */}
            <p>Set in Archivo. Hosted on {basePath ? 'GitHub Pages' : 'Netlify'}.</p>
          </div>
        </div>
      </div>
      <div className="footer-name-wrap" aria-hidden="true">
        <p className="footer-name display">
          {name}
          <span className="red">.</span>
        </p>
      </div>
    </footer>
  )
}
