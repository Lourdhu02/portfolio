import type { Metadata } from 'next'
import { NOW } from '@/content/now'
import { Block, PageHead } from '@/components/Page'
import { displayDate, siteAddress } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Now',
  description: 'What I am building, learning, writing and looking for.',
  alternates: { canonical: siteAddress('/now/') },
}

export default function Now() {
  return (
    <main id="content" tabIndex={-1}>
      <PageHead
        meta={`Updated ${displayDate(NOW.updated)}`}
        title={<h1 className="page-title display">
            Now<span className="red">.</span>
          </h1>}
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
