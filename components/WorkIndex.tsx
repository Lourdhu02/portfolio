import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Project } from '@/content/projects'
import { ProjectFigure } from './figures'
import { IndexPointer } from './IndexPointer'
import { Roll } from './Roll'
import { Source } from './Source'

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1) + '.'

/** Projects as a typographic index: title, one sentence, one number, and what stands for the project. */
export function WorkIndex({
  projects,
  level = 3,
}: {
  projects: Project[]
  /** Heading level of the project titles, to follow the page's outline. */
  level?: 2 | 3
}) {
  const Title = `h${level}` as const
  return (
    <div className="index-wrap">
      <ol className="index">
        {projects.map((project) => (
          <li
            className="index-row grid"
            key={project.slug}
            data-figure={project.figure}
            data-tone={project.tone}
            data-media={project.media ? '' : undefined}
          >
            <div className="index-main body">
              <ViewTransition name={`title-${project.slug}`} share="title" default="none">
                <Title className="index-title display">
                  <Link href={`/work/${project.slug}/`}>{project.title}</Link>
                </Title>
              </ViewTransition>
              <p className="lead index-line">{project.line}</p>
            </div>
            <div className="index-proof meta">
              <p className="index-number display">
                <Roll value={project.index.value} />
              </p>
              <Source metric={project.index.metric}>{sentence(project.index.label)}</Source>
            </div>
            <div className="index-figure tone-ground">
              <ProjectFigure project={project} />
            </div>
          </li>
        ))}
      </ol>
      <IndexPointer>
        {projects.map((project) => (
          <div className="pointer-cell" key={project.slug}>
            <ProjectFigure project={project} />
          </div>
        ))}
      </IndexPointer>
    </div>
  )
}
