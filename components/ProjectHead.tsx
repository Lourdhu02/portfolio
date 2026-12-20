import Link from 'next/link'
import { ViewTransition } from 'react'
import { PROJECTS, type Project } from '@/content/projects'
import { PageHead } from './Page'
import { Roll } from './Roll'
import { Source } from './Source'

/** Title, one sentence, and the project's number set across the whole grid. */
const TONES = ['red', 'blue', 'ink'] as const

export function ProjectHead({ project }: { project: Project }) {
  // Each project's number sits on its own field, in the order of the index.
  const tone = TONES[PROJECTS.findIndex((p) => p.slug === project.slug) % TONES.length]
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
      <section className={`grid headline tone-${tone}`} aria-label="Headline number">
        <p className="full headline-number display">
          <Roll value={project.headline.value} />
        </p>
        <div className="body headline-note">
          <p className="lead">{project.headline.label.replace(/^./, (c) => c.toUpperCase())}.</p>
          <Source metric={project.headline.metric} />
        </div>
      </section>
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
