import Link from 'next/link'
import { ViewTransition, type CSSProperties } from 'react'
import { PROJECTS, type Project } from '@/content/projects'
import { TRUTH } from '@/content/truth'
import { withBase } from '@/lib/path'
import { Icon } from './Icon'
import { ProjectArt } from './ProjectArt'
import { Roll, emWidth, fitStyle } from './Roll'
import { Source } from './Source'
import { projectIcon } from './WorkIndex'

/** The title's width in em with its full stop, so CSS can keep it on the page: see .project-head. */
const titleStyle = (title: string) => ({ '--title-em': emWidth(`${title}.`) }) as CSSProperties

/**
 * The top of a project page: the title (the shared element the index card's
 * title travels into) and its sentence beside the project's drawing on its
 * own colour, then the project's number on a card across the grid.
 */
export function ProjectHead({ project }: { project: Project }) {
  return (
    <>
      <header className="grid project-head" style={titleStyle(project.title)}>
        <div className="project-head-text">
          <p className="caption page-meta">
            <Link className="line-link back-link" href="/work/">
              <Icon name="arrow-left" />
              Work
            </Link>
          </p>
          <ViewTransition name={`title-${project.slug}`} share="title" default="none">
            <h1 className="page-title display">
              {project.title}
              <span className="red">.</span>
            </h1>
          </ViewTransition>
          <p className="lead page-lead">{project.line}</p>
        </div>
        <figure className={`card project-art-card tone-${project.tone}`}>
          <p className="card-label">
            <Icon name={projectIcon(project.slug)} />
            {project.year}
          </p>
          <ProjectArt slug={project.slug} />
        </figure>
      </header>
      <section className="grid headline-row" aria-label="Headline number">
        <div className={`card headline tone-${project.tone}`}>
          <p className="headline-number display" style={fitStyle(project.headline.value)}>
            <Roll value={project.headline.value} />
          </p>
          <div className="headline-note">
            <p className="lead">{project.headline.label.replace(/^./, (c) => c.toUpperCase())}.</p>
            <Source metric={project.headline.metric} />
          </div>
        </div>
      </section>
    </>
  )
}

/**
 * The end of a project page: the next project in index order, wrapping
 * round, as a card in its colour with its drawing (the whole card is the
 * link, and its title travels into the next page's head), then the two ways
 * to get in touch.
 */
export function NextProject({ project }: { project: Project }) {
  const at = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(at + 1) % PROJECTS.length]
  const { email, links } = TRUTH.identity
  return (
    <section className="grid next" aria-labelledby="next-title">
      <div className={`card next-card tone-${next.tone}`} style={titleStyle(next.title)}>
        <h2 className="card-label next-label" id="next-title">
          <Icon name="arrow-right" />
          Next project
        </h2>
        <div className="next-main">
          <ViewTransition name={`title-${next.slug}`} share="title" default="none">
            <p className="next-title display">
              <Link className="card-cover" href={`/work/${next.slug}/`}>
                {next.title}
              </Link>
            </p>
          </ViewTransition>
          <p className="lead next-line">{next.line}</p>
        </div>
        <div className="next-art">
          <ProjectArt slug={next.slug} />
        </div>
        <Icon name="arrow-up-right" className="card-arrow" />
      </div>
      <p className="full next-contact">
        <a className="line-link" href={`mailto:${email}`}>
          <Icon name="mail" />
          {email}
        </a>
        <a className="line-link" href={withBase(links.resume)}>
          <Icon name="file-down" />
          Résumé (PDF)
        </a>
      </p>
    </section>
  )
}

/** A project's facts on one paper card, a term and its detail per row. */
export function Facts({ facts }: { facts: Project['facts'] }) {
  return (
    <dl className="facts">
      {facts.map(({ term, detail }) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  )
}
