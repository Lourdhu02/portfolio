import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { NOW } from '@/content/now'
import { Block, PageHead } from '@/components/Page'
import { displayDate } from '@/lib/site'

export const metadata: Metadata = pageMeta({
  title: 'Now',
  description:
    'What I am building, learning, writing and looking for.',
  path: '/now/',
})

export default function Now() {
  return (
    <main id="content" tabIndex={-1}>
      <PageHead
        tone="red"
        meta={`Updated ${displayDate(NOW.updated)}`}
        title={
          <h1 className="page-title display">
            Now
            <span className="red">.</span>
          </h1>
        }
        lead="What has my attention in Bengaluru."
      />
      {NOW.items.map((item) => (
        <Block key={item.label} title={item.label}>
          <p className="lead measure-p">{item.text}</p>
        </Block>
      ))}
    </main>
  )
}
