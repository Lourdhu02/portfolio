import Link from 'next/link'
import type { CSSProperties } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PROJECTS, project as find, type Table } from '@/content/projects'
import { ProjectFigure } from '@/components/figures'
import { Numbers } from '@/components/Numbers'
import { Block } from '@/components/Page'
import { Facts, NextProject, ProjectHead } from '@/components/ProjectHead'
import { SourceLink } from '@/components/Source'
import { pageMeta } from '@/lib/meta'
import { Main } from '@/components/Main'

type Props = { params: Promise<{ slug: string }> }
/** Meter OCR has its own page with the full case study. */
const pages = PROJECTS.filter((p) => p.slug !== 'meter-ocr')
export const dynamicParams = false
export function generateStaticParams() {
  return pages.map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = find(slug)
  if (!project) return {}
  return pageMeta({
    title: project.title,
    description: project.line,
    path: `/work/${slug}/`,
    image: `work-${slug}`,
  })
}

/** A table of measurements with its one context line and source. */
function Results({ table }: { table: Table }) {
  // Each bar is its value over the largest, so lengths are strictly proportional. All zero draws no bars.
  const largest = table.bars ? Math.max(0, ...table.bars.values) : 0
  const share = (r: number) => (table.bars && largest > 0 ? table.bars.values[r] / largest : 0)
  return (
    <>
      <div className="table-scroll" tabIndex={0} role="region" aria-label={table.caption}>
        <table className="results">
          <caption className="caption results-caption">{table.caption}</caption>
          <thead>
            <tr>
              {table.head.map((cell) => (
                <th key={cell} scope="col">
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={String(row[0])}>
                {row.map((cell, i) =>
                  i === 0 ? (
                    <th key={i} scope="row">
                      {cell}
                    </th>
                  ) : table.bars?.column === i ? (
                    <td key={i} className="bar-cell">
                      <span className="bar-value">{cell}</span>
                      <span className="bar" aria-hidden="true" style={{ '--v': share(r) } as CSSProperties} />
                    </td>
                  ) : (
                    <td key={i}>{cell}</td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="sources">
        <div className="caption source">
          <span>{table.context}</span> <SourceLink source={table.source} />
        </div>
      </div>
    </>
  )
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = find(slug)
  if (!project || slug === 'meter-ocr') notFound()
  return (
    <Main>
      <ProjectHead project={project} />
      <Block title="Problem">
        <div className="stack measure">
          {project.problem.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Block>
      <Block title={project.madeTitle}>
        <div className="stack measure">
          {project.made.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        {project.figure ? (
          <div className="block-figure">
            <ProjectFigure project={project} />
          </div>
        ) : null}
      </Block>
      {project.table ? (
        <Block title="Measured">
          <Results table={project.table} />
        </Block>
      ) : null}
      <Block title="Numbers">
        <Numbers metrics={project.numbers} />
        {project.caveat ? <p className="measure-p block-note">{project.caveat}</p> : null}
      </Block>
      <Block title="Details">
        <Facts facts={project.facts} />
      </Block>
      <Block title="Links">
        <ul className="links">
          {project.links.map(({ label, href }) => (
            <li key={href}>
              <a className="line-link" href={href} rel="noreferrer">
                {label}
              </a>
            </li>
          ))}
          {project.writeup ? (
            <li>
              <Link className="line-link" href={`/writing/${project.writeup}/`}>
                Read the related note
              </Link>
            </li>
          ) : null}
        </ul>
      </Block>
      {project.next ? (
        <Block title="What I’d do next">
          <p className="measure-p">{project.next}</p>
        </Block>
      ) : null}
      <NextProject project={project} />
    </Main>
  )
}
