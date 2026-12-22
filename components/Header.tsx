import Link from 'next/link'
import { posts } from '#velite'
import { PROJECTS } from '@/content/projects'
import { TRUTH } from '@/content/truth'
import { withBase } from '@/lib/path'
import { Menu, type MenuPanel } from './Menu'
import { placesLabel } from './nav'

export function Header() {
  const { name, email, location, links } = TRUTH.identity
  const notes = posts.filter((post) => !post.draft).length
  const panels: MenuPanel[] = [
    { label: 'Work', href: '/work/', note: `${PROJECTS.length} projects`, tone: 'red' },
    { label: 'Writing', href: '/writing/', note: `${notes} field notes`, tone: 'blue' },
    { label: 'About', href: '/about/', note: location, tone: 'ink' },
    { label: 'Elsewhere', href: '/elsewhere/', note: placesLabel(), tone: 'paper' },
  ]
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="wordmark-clip">
          <Link className="wordmark display" href="/" aria-label={`${name}, home`}>
            {name}
            <span className="red">.</span>
          </Link>
        </div>
        <Menu name={name} email={email} resume={withBase(links.resume)} panels={panels} />
      </div>
    </header>
  )
}
