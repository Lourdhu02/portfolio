import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHead } from '@/components/Page'
import { siteAddress } from '@/lib/site'
import { withBase } from '@/lib/path'

/** The old address of the SVTRv2-ARD page. The work now sits under SVTR engines. */
export const metadata: Metadata = {
  title: 'SVTRv2-ARD',
  description: 'This project is now part of the SVTR engines page.',
  alternates: { canonical: siteAddress('/work/svtr/') },
  robots: { index: false, follow: true },
}

export default function Moved() {
  return (
    <main id="content" tabIndex={-1}>
      <meta httpEquiv="refresh" content={`0; url=${withBase('/work/svtr/')}`} />
      <PageHead
        meta={
          <Link className="line-link" href="/work/">
            Work
          </Link>
        }
        title={
          <h1 className="page-title display">
            Moved<span className="red">.</span>
          </h1>
        }
        lead={
          <>
            SVTRv2-ARD is now part of{' '}
            <Link className="line-link" href="/work/svtr/">
              SVTR engines
            </Link>
            . The research note is still at{' '}
            <Link className="line-link" href="/writing/svtrv2-ard/">
              its old address
            </Link>
            .
          </>
        }
      />
    </main>
  )
}
