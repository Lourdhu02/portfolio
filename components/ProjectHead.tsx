import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Project } from '@/content/projects'
import { MediaFigure } from './Media'
import { PageHead } from './Page'
import { Roll } from './Roll'
import { Source } from './Source'

/** Title, one sentence, the project's number set across the whole grid, and its first picture. */
export function ProjectHead({ project }: { project: Project }) {
  const [lead] = project.media ?? []
  return (
    <>
      <PageHead
        meta={
          <Link className="line-link" href="/work/">
            Work
          </Link>
        }
        title={
          <ViewTransition name={`title-${project.slug}`} share="title" default="none">
            <h1 className="page-title display">
              {project.title}
              <span className="red">.</span>
            </h1>
          </ViewTransition>
        }
        lead={project.line}
      />
      <section className={`grid headline tone-${project.tone}`} aria-label="Headline number">
        <p className="full headline-number display">
          <Roll value={project.headline.value} />
        </p>
        <div className="body headline-note">
          <p className="lead">{project.headline.label.replace(/^./, (c) => c.toUpperCase())}.</p>
          <Source metric={project.headline.metric} />
        </div>
      </section>
      {lead ? (
        <div className="grid lead-media">
          <div className="full">
            <MediaFigure item={lead} sizes="(min-width: 1280px) 1184px, 100vw" priority />
          </div>
        </div>
      ) : null}
    </>
  )
}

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
