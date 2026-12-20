import Link from 'next/link'
import { HERO_PROOF, PROJECTS, selectedProjects } from '@/content/projects'
import { TRUTH, show } from '@/content/truth'
import { CopyEmail } from '@/components/CopyEmail'
import { Reading } from '@/components/Reading'
import { Roll } from '@/components/Roll'
import { Source } from '@/components/Source'
import { WorkIndex } from '@/components/WorkIndex'
import { withBase } from '@/lib/path'

export default function Home() {
  const { identity } = TRUTH
  const p50 = HERO_PROOF.metric
  return (
    <main id="content" tabIndex={-1} data-home="">
      <section className="hero" aria-labelledby="name">
        <div className="hero-name">
          <h1 id="name" className="name display">
            <span>Lourdhu</span> <span>
              Raju<span className="red">.</span>
            </span>
          </h1>
        </div>
        <div className="grid hero-row">
          <p className="hero-line lead">{identity.line}</p>
          <div className="hero-proof">
            <p className="hero-number display red">
              <Roll value={HERO_PROOF.value} />
            </p>
            <Source metric={p50}>
              Faster end-to-end p50 on the GPU path: {show(p50, 'before')} to {show(p50)}, on the
              same 1,000 meter photos.
            </Source>
          </div>
          <Reading />
        </div>
      </section>

      <section className="work" aria-labelledby="work-title">
        <div className="grid block work-head">
          <h2 className="meta" id="work-title">
            Selected work
          </h2>
        </div>
        <WorkIndex projects={selectedProjects} />
        <div className="grid work-more">
          <p className="body">
            <Link className="line-link" href="/work/">
              All {PROJECTS.length} projects
            </Link>
          </p>
        </div>
      </section>

      <section className="grid block contact" id="contact" aria-labelledby="contact-title">
        <h2 className="meta" id="contact-title">
          Contact
        </h2>
        <div className="body">
          <p className="lead contact-line">{identity.availability}</p>
          <p className="email display">
            <a href={`mailto:${identity.email}`}>{identity.email}</a>
          </p>
          <p className="contact-actions">
            <CopyEmail email={identity.email} />
            <a className="line-link" href={withBase(identity.links.resume)}>
              Résumé (PDF)
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
