import Link from 'next/link'
import type { CSSProperties } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PROJECTS, project as find, type Table } from '@/content/projects'
import { ProjectFigure } from '@/components/figures'
import { MediaFigure } from '@/components/Media'
import { Numbers } from '@/components/Numbers'
import { Block } from '@/components/Page'
import { Facts, ProjectHead } from '@/components/ProjectHead'
import { SourceLink } from '@/components/Source'
import { pageMeta } from '@/lib/meta'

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
                      <span
                        className="bar"
                        aria-hidden="true"
                        style={{ '--v': table.bars.values[r] / Math.max(...table.bars.values) } as CSSProperties}
                      />
                      {cell}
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
  const [, ...gallery] = project.media ?? []
  return (
    <main id="content" tabIndex={-1} data-kind={project.figure ?? 'media'}>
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
            <ProjectFigure project={{ ...project, media: undefined }} />
          </div>
        ) : null}
      </Block>
      {gallery.length ? (
        <section className="grid block gallery-block" aria-label="Pictures">
          <h2 className="meta">Pictures</h2>
          <div className="full gallery" data-count={gallery.length}>
            {gallery.map((item) => (
              <MediaFigure key={item.key} item={item} sizes="(min-width: 1280px) 40vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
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
    </main>
  )
}
