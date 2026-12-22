import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'
import { NOW } from '@/content/now'
import { PageHead, Tiles } from '@/components/Page'
import { Icon } from '@/components/Icon'
import type { IconName } from '@/lib/icons'
import { displayDate } from '@/lib/site'
import { Main } from '@/components/Main'

export const metadata: Metadata = pageMeta({
  title: 'Now',
  description:
    'What I am building, maintaining and testing, and what I am looking for.',
  path: '/now/',
})

/** Each item's icon and field, in the order content/now.ts lists them. */
const LOOK: Record<string, { icon: IconName; tone?: 'blue' | 'ink' }> = {
  Building: { icon: 'hammer', tone: 'blue' },
  Maintaining: { icon: 'wrench' },
  Testing: { icon: 'flask-conical' },
  'Looking for': { icon: 'search', tone: 'ink' },
}

const slug = (label: string) => `now-${label.toLowerCase().replace(/\s+/g, '-')}`

export default function Now() {
  const updated = displayDate(NOW.updated)
  return (
    <Main>
      <PageHead
        tone="red"
        meta={`Updated ${updated}`}
        title={
          <h1 className="page-title display">
            Now
            <span className="red">.</span>
          </h1>
        }
        lead="What has my attention in Bengaluru."
      />
      <div className="grid tiles-grid now-grid">
        {NOW.items.map((item, i) => {
          const look = LOOK[item.label] ?? { icon: 'radio' }
          return (
            <section
              key={item.label}
              className={`card now-card${look.tone ? ` tone-${look.tone}` : ''}`}
              aria-labelledby={slug(item.label)}
            >
              <h2 className="card-label now-label" id={slug(item.label)}>
                <Icon name={look.icon} />
                {item.label}
              </h2>
              <p className="now-text">{item.text}</p>
              {i === 0 ? (
                <>
                  <Tiles tone="blue" cols={2} rows={1} start={3} className="now-tiles" />
                  <p className="sticker tiles-sticker" aria-hidden="true">
                    {updated}
                  </p>
                </>
              ) : null}
            </section>
          )
        })}
      </div>
    </Main>
  )
}
