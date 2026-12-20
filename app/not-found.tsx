import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

/** The OCR system answers an unreadable photo with NA. So does the site. */
export default function NotFound() {
  return (
    <main id="content" tabIndex={-1}>
      <section className="grid not-found tone-red">
        <p className="full not-found-mark display" aria-hidden="true">
          NA<span className="red">.</span>
        </p>
        <div className="body">
          <h1 className="lead">This page could not be read.</h1>
          <p className="not-found-note caption">
            My OCR system answers “NA” when a photo is unreadable, in place of a wrong number.
            This address gets the same answer.
          </p>
          <p className="not-found-link">
            <Link className="line-link" href="/">
              Back to the homepage
            </Link>
          </p>
        </div>
      </section>
    </main>
  )
}
