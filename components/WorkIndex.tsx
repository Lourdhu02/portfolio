import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Project } from '@/content/projects'
import { ProjectFigure } from './figures'
import { Roll } from './Roll'
import { Source } from './Source'

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1) + '.'

/** Projects as a typographic index: title, one sentence, one number. */
export function WorkIndex({ projects }: { projects: Project[] }) {
  return (
    <ol className="index">
      {projects.map((project) => (
        <li className="index-row grid" key={project.slug} data-figure={project.figure}>
          <div className="index-main body">
            <ViewTransition name={`title-${project.slug}`} share="title" default="none">
              <h3 className="index-title display">
                <Link href={`/work/${project.slug}/`}>{project.title}</Link>
              </h3>
            </ViewTransition>
            <p className="lead index-line">{project.line}</p>
          </div>
          <div className="index-proof meta">
            <p className="index-number display">
              <Roll value={project.index.value} />
            </p>
            <Source metric={project.index.metric}>{sentence(project.index.label)}</Source>
          </div>
          <div className="index-figure">
            <ProjectFigure kind={project.figure} />
          </div>
        </li>
      ))}
    </ol>
  )
}
