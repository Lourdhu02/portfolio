import Image from 'next/image'
import type { Metadata } from 'next'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { TRUTH, METRICS, factor, fmt, show } from '@/content/truth'
import { Block, PageHead } from '@/components/Page'
import { Source, SourceLink } from '@/components/Source'
import { CopyEmail } from '@/components/CopyEmail'
import { withBase } from '@/lib/path'
import { pageMeta } from '@/lib/meta'
import { Main } from '@/components/Main'
import { Icon } from '@/components/Icon'

export const metadata: Metadata = pageMeta({
  title: 'About',
  description:
    'Machine learning engineer at Sujanix, founder of spacedrift, and independent researcher in Bengaluru.',
  path: '/about/',
})

export default function About() {
  const m = METRICS.meterOcr
  const { identity, studio, career, publications, education, certifications } = TRUTH
  const portrait = existsSync(join(process.cwd(), 'public/me.jpg'))
  return (
    <Main>
      <PageHead
        tone="ink"
        meta={`${identity.role}, ${identity.location}`}
        title={
          <h1 className="page-title display">
            About
            <span className="red">.</span>
          </h1>
        }
        lead="I work where models meet production: computer vision, TensorRT and GPU serving."
      />

      <Block title="The work">
        {portrait ? (
          <Image
            className="portrait"
            src={withBase('/me.jpg')}
            alt="Lourdu Raju"
            width={480}
            height={600}
          />
        ) : null}
        <div className="stack measure">
          <p>
            At {identity.company} I own the meter-reading OCR platform for two state electricity
            utilities, from training data to {m.engines.value} TensorRT FP16 engines behind Triton.
          </p>
          <p>
            The service handled {fmt(m.busiestDay.value)} requests on its busiest day. The GPU path
            answers {Math.round(factor(m.p50))}× faster than the serverless path:{' '}
            {show(m.p50, 'before')} to {show(m.p50)} p50 on the same photos.
          </p>
          <p>
            I measure before I claim, and I ship behind a canary. When the faster path read{' '}
            {show(m.canaryGap)} against serverless&apos;s {show(m.canaryGap, 'before')}, that gap
            set the rollout pace.
          </p>
        </div>
        <div className="sources">
          {[m.engines, m.busiestDay, m.p50, m.canaryGap].map((metric) => (
            <Source key={metric.label} metric={metric}>
              {metric.label}. {metric.context}
            </Source>
          ))}
        </div>
      </Block>

      <Block title={studio.name}>
        <div className="stack measure">
          <p>
            I founded and run a {studio.team}-person ML studio alongside my full-time role. We work
            on document AI and reproducible research operations. We have worked with{' '}
            {studio.clients} clients, including {studio.repeatClients} repeat clients, and generated
            INR {studio.revenueLakh} lakh in revenue from fixed-scope work.
          </p>
        </div>
        <div className="sources">
          <div className="caption source">
            <span>Studio figures are from my résumé.</span> <SourceLink source={studio.source} />
          </div>
        </div>
        <p className="block-note">
          <a className="line-link" href={identity.links.studio} rel="noreferrer">
            Visit spacedrift.in
          </a>
        </p>
      </Block>

      <Block title="Timeline">
        <ol className="about-cards">
          {career.map((job, i) => (
            <li key={job.company} className={`card about-card${i === 0 ? ' tone-blue' : ''}`}>
              <p className="card-label">
                <Icon name="briefcase-business" />
                {job.period}
              </p>
              <div>
                <h3 className="about-card-title">
                  {job.role}, {job.company}
                </h3>
                <p className="caption">{job.location}</p>
              </div>
              <p className="timeline-text">{job.description}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Publications and open source">
        <ul className="about-cards about-cards-pair">
          {publications.map((item) => (
            <li key={item.title} className="card about-card">
              <p className="card-label">
                <Icon name="file-text" />
                {item.year}
              </p>
              <div>
                <h3 className="about-card-title">
                  <a href={item.url} rel="noreferrer">
                    {item.title}
                  </a>
                </h3>
                <p className="caption">{item.venue}</p>
              </div>
              <p className="timeline-text">{item.description}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Education">
        <ul className="about-cards">
          <li className="card about-card">
            <p className="card-label">
              <Icon name="graduation-cap" />
              {education.graduation}
            </p>
            <div>
              <h3 className="about-card-title">{education.degree}</h3>
              <p className="caption">
                {education.institution}, {education.location}
              </p>
            </div>
          </li>
        </ul>
      </Block>

      <Block title="Credentials">
        <ul className="about-cards about-cards-pair">
          {certifications.map((item) => (
            <li key={item.title} className="card about-card">
              <p className="card-label">
                <Icon name="award" />
                {item.issuer}
              </p>
              <div>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="caption">{item.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Contact">
        <p className="lead">
          <a href={`mailto:${identity.email}`}>{identity.email}</a>
        </p>
        <p className="contact-actions">
          <CopyEmail email={identity.email} />
          <a className="line-link" href={withBase(identity.links.resume)}>
            Résumé (PDF)
          </a>
        </p>
      </Block>
    </Main>
  )
}
