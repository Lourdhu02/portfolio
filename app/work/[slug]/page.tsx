import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PROJECTS, project as find } from '@/content/projects'
import { ProjectFigure } from '@/components/figures'
import { Numbers } from '@/components/Numbers'
import { Block } from '@/components/Page'
import { Facts, ProjectHead } from '@/components/ProjectHead'
import { siteAddress } from '@/lib/site'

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
  return {
    title: project.title,
    description: project.line,
    alternates: { canonical: siteAddress(`/work/${slug}/`) },
    openGraph: { title: project.title, description: project.line, url: siteAddress(`/work/${slug}/`) },
  }
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = find(slug)
  if (!project || slug === 'meter-ocr') notFound()
  return (
    <main id="content" tabIndex={-1}>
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
        <div className="block-figure">
          <ProjectFigure kind={project.figure} />
        </div>
      </Block>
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
                Read the full write-up
              </Link>
            </li>
          ) : null}
        </ul>
      </Block>
      {project.next ? (
        <Block title="What I’d do differently">
          <p className="measure-p">{project.next}</p>
        </Block>
      ) : null}
    </main>
  )
}
