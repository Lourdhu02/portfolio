import type { ReactNode } from 'react'

/** A ruled section: its name left of the text axis, its content on it. */
export function Block({
  title,
  children,
  className = '',
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`grid block ${className}`}>
      <h2 className="meta">{title}</h2>
      <div className="body">{children}</div>
    </section>
  )
}

/** The top of every page but the homepage. */
export function PageHead({
  meta,
  title,
  lead,
  size = 'page',
  tone,
}: {
  meta: ReactNode
  title: ReactNode
  lead?: ReactNode
  size?: 'page' | 'article'
  /** Sets the head on a field of colour. */
  tone?: 'red' | 'blue' | 'ink'
}) {
  return (
    <header className={`grid page-head${tone ? ` page-head-field tone-${tone}` : ''}`}>
      <div className="meta caption page-meta">{meta}</div>
      <div className={size === 'page' ? 'full' : 'body'}>{title}</div>
      {lead ? <p className="body lead page-lead">{lead}</p> : null}
    </header>
  )
}
