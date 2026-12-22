import Link from 'next/link'
import { ViewTransition, type CSSProperties } from 'react'
import type { Project } from '@/content/projects'
import type { IconName } from '@/lib/icons'
import { Icon } from './Icon'
import { ProjectArt } from './ProjectArt'
import { Roll, emWidth, fitStyle } from './Roll'
import { Source } from './Source'

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1) + '.'

/** The icon beside a project's year on its card: what kind of thing it is. */
const ICON: Record<string, IconName> = {
  'meter-ocr': 'scan-line',
  lannotex: 'package',
  svtr: 'cpu',
  achilles: 'flask-conical',
  finsentinel: 'file-text',
  echome: 'brain',
  'no-final-save': 'pen-line',
}
export const projectIcon = (slug: string): IconName => ICON[slug] ?? 'layers'

/**
 * How many of twelve columns each card takes, row by row: a large card and a
 * smaller one, three equal, then the pair the other way round. The rows
 * always fill, whatever the count: a last row of one runs across.
 */
export function bentoSpans(count: number): number[] {
  const pairs = [
    [7, 5],
    [5, 7],
  ]
  const spans: number[] = []
  let row = 0
  let pair = 0
  while (spans.length < count) {
    const left = count - spans.length
    if (left === 1) spans.push(12)
    // A row of three where it leaves no single card behind.
    else if (left === 3 || (row % 2 === 1 && left >= 5)) spans.push(4, 4, 4)
    else spans.push(...pairs[pair++ % 2])
    row += 1
  }
  return spans
}

/**
 * Projects as an asymmetric bento of cards, each in its project's colour: the
 * drawing, the title (the whole card is its link), one sentence, and one
 * number with its source. It stays an ordered list.
 */
export function WorkIndex({
  projects,
  level = 3,
}: {
  projects: Project[]
  /** Heading level of the project titles, to follow the page's outline. */
  level?: 2 | 3
}) {
  const Title = `h${level}` as const
  const spans = bentoSpans(projects.length)
  return (
    <ol className="grid index">
      {projects.map((project, i) => (
        <li
          className={`card index-card tone-${project.tone}`}
          key={project.slug}
          data-tone={project.tone}
          data-span={spans[i]}
          style={{ '--title-em': emWidth(project.title) } as CSSProperties}
        >
          <p className="card-label">
            <Icon name={projectIcon(project.slug)} />
            {project.year}
          </p>
          <div className="index-art">
            <ProjectArt slug={project.slug} />
          </div>
          <div className="index-main">
            <ViewTransition name={`title-${project.slug}`} share="title" default="none">
              <Title className="index-title display">
                <Link className="card-cover" href={`/work/${project.slug}/`}>
                  {project.title}
                </Link>
              </Title>
            </ViewTransition>
            <p className="index-line">{project.line}</p>
          </div>
          <div className="index-proof">
            <p className="index-number display" style={fitStyle(project.index.value)}>
              <Roll value={project.index.value} />
            </p>
            <Source metric={project.index.metric}>{sentence(project.index.label)}</Source>
          </div>
          <Icon name="arrow-up-right" className="card-arrow" />
        </li>
      ))}
    </ol>
  )
}
