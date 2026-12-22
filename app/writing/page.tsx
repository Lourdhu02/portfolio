import Link from 'next/link'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { posts } from '#velite'
import { PageHead, Tiles } from '@/components/Page'
import { displayDate, readingTime } from '@/lib/site'
import { Main } from '@/components/Main'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = pageMeta({
  title: 'Writing',
  description:
    'Post-mortems, inference notes and research by Lourdu Raju.',
  path: '/writing/',
})

export default function Writing() {
  const published = [...posts].filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <Main>
      <PageHead
        tone="red"
        meta={`${published.length} field notes`}
        title={
          <h1 className="page-title display">
            Writing
            <span className="red">.</span>
          </h1>
        }
        lead="Post-mortems, inference notes and research. What worked, what broke, and how I measured it."
      />
      <ol className="grid tiles-grid note-cards">
        {published.map((post, i) => (
          <li className={`card note-card${i === 0 ? ' tone-blue' : ''}`} key={post.slug}>
            <p className="card-label">
              <Icon name="notebook-pen" />
              <time dateTime={post.date}>{displayDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              {readingTime(post.content)} min read
            </p>
            <h2 className="note-title display">
              <Link className="card-cover" href={`/writing/${post.slug}/`}>
                {post.title}
              </Link>
            </h2>
            {i === 0 ? <Tiles tone="blue" cols={4} rows={1} start={2} className="note-tiles" /> : null}
            <p className="note-summary">{post.summary}</p>
            <Icon name="arrow-up-right" className="card-arrow" />
          </li>
        ))}
      </ol>
    </Main>
  )
}
