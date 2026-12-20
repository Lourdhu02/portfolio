import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { posts } from '#velite'
import { METRICS, PREPRINT_PAGES, type Metric } from '@/content/truth'
import { PROJECTS } from '@/content/projects'
import { Block, PageHead } from '@/components/Page'
import { Source } from '@/components/Source'
import { siteAddress, displayDate, readingTime } from '@/lib/site'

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
  'svtrv2-ard': Object.values(METRICS.svtrv2),
  finsentinel: Object.values(METRICS.finSentinel),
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
  return post
    ? {
        title: post.title,
        description: post.summary,
        alternates: { canonical: siteAddress(`/writing/${slug}/`) },
        openGraph: {
          type: 'article',
          title: post.title,
          description: post.summary,
          url: siteAddress(`/writing/${slug}/`),
          publishedTime: post.date,
        },
      }
    : {}
}
export default async function Article({ params }: Props) {
  const { slug } = await params
  const post = posts.find((p) => p.slug === slug && !p.draft)
  if (!post) notFound()
  const project = PROJECTS.find((p) => p.writeup === slug)
  return (
    <main id="content" tabIndex={-1}>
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
    </main>
  )
}
