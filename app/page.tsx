import Link from 'next/link'
import type { CSSProperties } from 'react'
import { HERO_PROOF, PROJECTS, project, selectedProjects } from '@/content/projects'
import { TRUTH, show } from '@/content/truth'
import { CopyEmail } from '@/components/CopyEmail'
import { LiveReading } from '@/components/LiveReading'
import { Roll } from '@/components/Roll'
import { Source } from '@/components/Source'
import { WorkIndex } from '@/components/WorkIndex'
import { withBase } from '@/lib/path'

/** The name, one letter at a time, so each can rise into place. */
function Letters({ text, from }: { text: string; from: number }) {
  return [...text].map((letter, i) => (
    <span className="char" key={i} style={{ '--i': from + i } as CSSProperties}>
      {letter}
    </span>
  ))
}

function Band({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  // Repeated so the row is always wider than the screen it slides across.
  const run = [...items, ...items, ...items]
  return (
    <p className={`band-row display${reverse ? ' band-reverse' : ''}`}>
      {run.map((item, i) => (
        <span key={i}>
          {item}
          <i className="band-stop" />
        </span>
      ))}
    </p>
  )
}

export default function Home() {
  const { identity } = TRUTH
  const p50 = HERO_PROOF.metric
  const [first, last] = identity.name.split(' ')
  const stack = project('meter-ocr')!.facts.find((fact) => fact.term === 'Stack')!.detail.split(', ')
  return (
    <main id="content" tabIndex={-1} data-home="">
      <section className="hero" aria-labelledby="name">
        <div className="hero-name">
          <h1 id="name" className="name display" aria-label={`${identity.name}.`}>
            <span className="word" aria-hidden="true">
              <Letters text={first} from={0} />
            </span>{' '}
            <span className="word" aria-hidden="true">
              <Letters text={last} from={first.length} />
              <span className="char red" style={{ '--i': first.length + last.length } as CSSProperties}>
                .
              </span>
            </span>
          </h1>
        </div>
        <div className="grid hero-row">
          <p className="hero-line lead">{identity.line}</p>
          <div className="hero-proof tile tone-red">
            <p className="hero-number display">
              <Roll value={HERO_PROOF.value} />
            </p>
            <Source metric={p50}>
              Faster end-to-end p50 on the GPU path: {show(p50, 'before')} to {show(p50)}, on the
              same 1,000 meter photos.
            </Source>
          </div>
          <LiveReading className="tile tone-blue" />
        </div>
      </section>

      <div className="band tone-ink" aria-hidden="true">
        <Band items={stack} />
        <Band items={PROJECTS.map((p) => p.title)} reverse />
      </div>

      <section className="work" aria-labelledby="work-title">
        <div className="grid block work-head">
          <h2 className="meta" id="work-title">
            Selected work
          </h2>
        </div>
        <WorkIndex projects={selectedProjects} />
        <div className="grid work-more">
          <p className="body work-more-links">
            <Link className="line-link" href="/work/">
              All {PROJECTS.length} projects
            </Link>
            <Link className="line-link" href="/work/#open-source">
              Open source
            </Link>
            <Link className="line-link" href="/work/#courses">
              Courses
            </Link>
          </p>
        </div>
      </section>

      <section className="grid block contact tone-blue" id="contact" aria-labelledby="contact-title">
        <h2 className="meta" id="contact-title">
          Contact
        </h2>
        <p className="body lead contact-line">{identity.availability}</p>
        <p className="full email display">
          <a href={`mailto:${identity.email}`}>{identity.email}</a>
        </p>
        <p className="body contact-actions">
          <CopyEmail email={identity.email} />
          <a className="line-link" href={withBase(identity.links.resume)}>
            Résumé (PDF)
          </a>
        </p>
      </section>
    </main>
  )
}
