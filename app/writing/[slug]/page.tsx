import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { posts } from '#velite'
import { METRICS, PREPRINT_PAGES, type Metric } from '@/content/truth'
import { PROJECTS } from '@/content/projects'
import { Block, PageHead } from '@/components/Page'
import { Source } from '@/components/Source'
import { pageMeta } from '@/lib/meta'
import { displayDate, readingTime } from '@/lib/site'
import { Main } from '@/components/Main'
import { Icon } from '@/components/Icon'

/** The measurements each note relies on. */
const sources: Record<string, Metric[]> = {
  'achilles-first-principles': Object.values(METRICS.achilles),
  'ctc-blank-frame-bug': [METRICS.meterOcr.readingAccuracy, METRICS.meterOcr.regressionTests],
  'tensorrt-uint8-transpose': [
    METRICS.meterOcr.classifierCompute,
    METRICS.meterOcr.throughput,
    METRICS.meterOcr.p50AtLoad,
    METRICS.meterOcr.sustainedL4,
  ],
  echome: Object.values(METRICS.echome),
  'svtrv2-ard': [...Object.values(METRICS.ard), METRICS.svtr.canvases, METRICS.svtr.v2Tests],
  finsentinel: [METRICS.finSentinel.corpus, METRICS.finSentinel.tests],
  'no-final-save': [PREPRINT_PAGES],
}

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return posts.filter((p) => !p.draft).map(({ slug }) => ({ slug }))
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug && !p.draft)
  if (!post) return {}
  return pageMeta({
    title: post.title,
    description: post.summary,
    path: `/writing/${slug}/`,
    image: `writing-${slug}`,
    published: post.date,
  })
}
export default async function Article({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug && !p.draft)
  if (!post) notFound()
  const project = PROJECTS.find((p) => p.writeup === slug)
  // The next note in the order of the Writing list, newest first, wrapping round to the newest.
  const published = posts.filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date))
  const at = published.findIndex((p) => p.slug === slug)
  const next = published.length > 1 ? published[(at + 1) % published.length] : undefined
  return (
    <Main>
      <article>
        <PageHead
          size="article"
          meta={
            <>
              <Link className="line-link" href="/writing/">
                Writing
              </Link>
              <p>
                <time dateTime={post.date}>{displayDate(post.date)}</time>
                <br />
                {readingTime(post.content)} min read
              </p>
            </>
          }
          title={<h1 className="article-title display">{post.title}</h1>}
          lead={post.summary}
        />
        <div className="grid article-body">
          <div className="body prose" dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
      <Block title="Measurements and sources">
        <ul className="sources">
          {(sources[slug] || []).map((metric) => (
            <li key={metric.label}>
              <Source metric={metric}>
                {metric.label}. {metric.context}
              </Source>
            </li>
          ))}
        </ul>
      </Block>
      {project ? (
        <Block title="Project">
          <Link className="line-link" href={`/work/${project.slug}/`}>
            {project.title}
          </Link>
        </Block>
      ) : null}
      {next ? (
        <Block title="Next note">
          <div className="card note-next">
            <p className="card-label">
              <Icon name="notebook-pen" />
              <time dateTime={next.date}>{displayDate(next.date)}</time>
            </p>
            <p className="note-title display">
              <Link className="card-cover" href={`/writing/${next.slug}/`}>
                {next.title}
              </Link>
            </p>
            <p className="note-summary">{next.summary}</p>
            <Icon name="arrow-right" className="card-arrow" />
          </div>
        </Block>
      ) : null}
    </Main>
  )
}
