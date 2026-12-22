import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHead } from '@/components/Page'
import { Icon } from '@/components/Icon'
import { ProjectArt } from '@/components/ProjectArt'
import { project } from '@/content/projects'
import { pageMeta } from '@/lib/meta'
import { withBase } from '@/lib/path'
import { Main } from '@/components/Main'

/** The old address of the SVTRv2-ARD page. The work now sits under SVTR engines. */
export const metadata: Metadata = {
  // Canonical, og:url and the share image all point at the page the work moved to.
  ...pageMeta({
    title: 'SVTRv2-ARD',
    description: 'This project is now part of the SVTR engines page.',
    path: '/work/svtr/',
    image: 'work-svtr',
  }),
  robots: { index: false, follow: true },
}

export default function Moved() {
  const svtr = project('svtr')
  if (!svtr) throw new Error('content/projects.ts: the moved SVTRv2-ARD page needs the svtr project.')
  return (
    <Main>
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
      <section className="grid moved" aria-label="Where it moved">
        <div className={`card moved-card tone-${svtr.tone}`}>
          <ProjectArt slug={svtr.slug} />
          <p className="moved-title display">
            <Link className="card-cover" href="/work/svtr/">
              {svtr.title}
            </Link>
          </p>
          <p>{svtr.line}</p>
          <Icon name="arrow-up-right" className="card-arrow" />
        </div>
      </section>
    </Main>
  )
}
