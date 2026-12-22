import Link from 'next/link'
import { HERO_PROOF, PROJECTS, project, selectedProjects } from '@/content/projects'
import { METRICS, TRUTH, fmt, show } from '@/content/truth'
import { NOW } from '@/content/now'
import { CopyEmail } from '@/components/CopyEmail'
import { Icon } from '@/components/Icon'
import { MeterArt } from '@/components/MeterArt'
import { Replay } from '@/components/Replay'
import { Roll } from '@/components/Roll'
import { TryReading } from '@/components/TryReading'
import { displayDate } from '@/lib/site'
import { Skills } from '@/components/Skills'
import { Source } from '@/components/Source'
import { WorkIndex } from '@/components/WorkIndex'
import { withBase } from '@/lib/path'
import { Main } from '@/components/Main'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/meta'

const homeTitle = `${TRUTH.identity.name}, machine learning engineer`
export const metadata: Metadata = {
  ...pageMeta({ title: homeTitle, description: TRUTH.identity.pitch, path: '/' }),
  // The full title, without the " · name" every other page carries.
  title: { absolute: homeTitle },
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

/** The production stack for the band, read from Meter OCR's Stack fact. Fails the build if it is missing. */
function meterStack(): string[] {
  const stack = project('meter-ocr')?.facts.find((fact) => fact.term === 'Stack')
  if (!stack) throw new Error('content/projects.ts: the meter-ocr project needs a "Stack" fact for the homepage band.')
  return stack.detail.split(', ')
}

/** "Machine Learning Engineer" and "Bengaluru, India" as one plain line. */
function roleLine({ role, location }: { role: string; location: string }): string {
  return `${role.charAt(0)}${role.slice(1).toLowerCase()} in ${location.split(',')[0]}`
}

export default function Home() {
  const { identity } = TRUTH
  const p50 = HERO_PROOF.metric
  const stack = meterStack()
  const { downloads, tests } = METRICS.lannotex
  const now = NOW.items[0]
  const lannotex = project('lannotex')
  if (!lannotex) throw new Error('content/projects.ts: the homepage package card needs the lannotex project.')
  return (
    <Main data-home="">
      <section className="hero" aria-labelledby="name">
        <div className="hero-name">
          <h1 id="name" className="name display">
            {identity.name}
            <span className="red">.</span>
          </h1>
          <p className="hero-role">{roleLine(identity)}</p>
        </div>
        <div className="grid bento">
          <figure className="card card-art tone-blue" data-replay="">
            <p className="card-label">
              <Icon name="scan-line" />
              How a meter gets read
            </p>
            <MeterArt />
            <figcaption className="caption card-art-caption">
              <span>
                Detect each digit, emit one token per time step, drop repeats and blanks, read. A
                diagram of the decoding rules, not a logged output.
              </span>
              <Replay />
            </figcaption>
            <p className="sticker" aria-hidden="true">
              In production for two state utilities
            </p>
          </figure>

          <div className="card card-proof tone-red">
            <p className="card-label">
              <Icon name="gauge" />
              Meter OCR, GPU path
            </p>
            <p className="hero-number display">
              <Roll value={HERO_PROOF.value} />
            </p>
            <Source metric={p50}>
              Faster end-to-end p50: {show(p50, 'before')} to {show(p50)}, on the same 1,000 meter
              photos.
            </Source>
          </div>

          <div className="card card-line">
            <p className="lead">{identity.line}</p>
            <ul className="card-links">
              <li>
                <a className="line-link" href={`mailto:${identity.email}`}>
                  <Icon name="mail" />
                  Email
                </a>
              </li>
              <li>
                <a className="line-link" href={withBase(identity.links.resume)}>
                  <Icon name="file-down" />
                  Résumé (PDF)
                </a>
              </li>
              <li>
                <a className="line-link" href={identity.links.github} rel="me noreferrer">
                  <Icon name="code-xml" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="card card-try">
            <p className="card-label">
              <Icon name="keyboard" />
              Try it
            </p>
            <TryReading />
          </div>

          <div className="card card-package tone-ink">
            <p className="card-label">
              <Icon name="package" />
              Open source
            </p>
            <h2 className="card-title display">
              <Link className="card-cover" href="/work/lannotex/">
                Lannotex
              </Link>
            </h2>
            <p className="caption">{lannotex.line}</p>
            <dl className="card-stats">
              <div>
                <dt className="caption">{downloads.label}</dt>
                <dd className="display">{fmt(downloads.value)}</dd>
              </div>
              <div>
                <dt className="caption">{tests.label}</dt>
                <dd className="display">{fmt(tests.value)}</dd>
              </div>
            </dl>
            <Icon name="arrow-up-right" className="card-arrow" />
          </div>

          <div className="card card-now">
            <p className="card-label">
              <Icon name="radio" />
              Now, {displayDate(NOW.updated)}
            </p>
            <p className="card-now-text">{now.text}</p>
            <p>
              <Link className="card-cover" href="/now/">
                What else has my attention
              </Link>
            </p>
            <Icon name="arrow-up-right" className="card-arrow" />
          </div>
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

      <Skills />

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
    </Main>
  )
}
