import Link from 'next/link'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { posts } from '#velite'
import { PageHead } from '@/components/Page'
import { displayDate, readingTime } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Writing',
  description:
    'Post-mortems, inference notes and research by Lourdu Raju.',
  path: '/writing/',
})

export default function Writing() {
  const published = [...posts].filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date))
  return (
    <main id="content" tabIndex={-1}>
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
      <ol className="notes">
        {published.map((post) => (
          <li className="grid notes-row" key={post.slug}>
            <p className="meta caption">
              <time dateTime={post.date}>{displayDate(post.date)}</time>
              <br />
              {readingTime(post.content)} min read
            </p>
            <div className="body">
              <h2 className="notes-title display">
                <Link href={`/writing/${post.slug}/`}>{post.title}</Link>
              </h2>
              <p className="notes-summary">{post.summary}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  )
}
