import Link from 'next/link'
import type { Metadata } from 'next'
import { Main } from '@/components/Main'
import { Icon } from '@/components/Icon'
import { Tiles } from '@/components/Page'

// No canonical address and no share card: the root layout sets neither, and a 404 should not be indexed.
export const metadata: Metadata = { title: 'Page not found', robots: { index: false } }

/** The OCR system answers an unreadable photo with NA. So does the site. */
export default function NotFound() {
  return (
    <Main>
      <section className="grid not-found">
        <div className="card not-found-card tone-red">
          <div className="not-found-top">
            <p className="not-found-mark display" aria-hidden="true">
              NA<span className="red">.</span>
            </p>
            <Tiles tone="red" cols={3} rows={2} start={2} className="not-found-tiles" />
          </div>
          <div className="not-found-text">
            <h1 className="lead">This page could not be read.</h1>
            <p className="not-found-note caption">
              My OCR system answers “NA” when a photo is unreadable, in place of a wrong number.
              This address gets the same answer.
            </p>
            <p className="not-found-links">
              <Link className="line-link" href="/">
                <Icon name="house" />
                Back to the homepage
              </Link>
              <Link className="line-link" href="/work/">
                <Icon name="briefcase-business" />
                See the work
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Main>
  )
}
