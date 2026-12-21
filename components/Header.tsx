import Link from 'next/link'
import { posts } from '#velite'
import { PROJECTS } from '@/content/projects'
import { TOOLS, TRUTH } from '@/content/truth'
import { Menu, type MenuPanel } from './Menu'

export function Header() {
  const { name, email, location } = TRUTH.identity
  const notes = posts.filter((post) => !post.draft).length
  const panels: MenuPanel[] = [
    { label: 'Work', href: '/work/', note: `${PROJECTS.length} projects, ${TOOLS.length} tools`, tone: 'red' },
    { label: 'Writing', href: '/writing/', note: `${notes} field notes`, tone: 'blue' },
    { label: 'About', href: '/about/', note: location, tone: 'ink' },
    { label: 'Elsewhere', href: '/elsewhere/', note: 'Nine places', tone: 'paper' },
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
        <Menu name={name} email={email} panels={panels} />
      </div>
    </header>
  )
}
