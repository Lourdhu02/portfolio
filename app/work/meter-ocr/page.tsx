import Link from 'next/link'
import type { Metadata } from 'next'
import { METRICS, fmt, show, factor, headroom, type Metric } from '@/content/truth'
import { project as find } from '@/content/projects'
import { Reading } from '@/components/Reading'
import { Block } from '@/components/Page'
import { Facts, NextProject, ProjectHead } from '@/components/ProjectHead'
import { Numbers } from '@/components/Numbers'
import { Source } from '@/components/Source'
import { pageMeta } from '@/lib/meta'
import { Main } from '@/components/Main'

const project = (() => {
  const found = find('meter-ocr')
  if (!found) throw new Error('content/projects.ts has no project with the slug "meter-ocr".')
  return found
})()

export const metadata: Metadata = pageMeta({
  title: project.title,
  description:
    'Production meter-reading OCR for two state electricity utilities, served on Triton and TensorRT.',
  path: '/work/meter-ocr/',
  image: 'work-meter-ocr',
})

/** The measurements behind a paragraph, each with its source. */
function Sources({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="sources">
      {metrics.map((metric) => (
        <Source key={metric.label} metric={metric}>
          {metric.label}. {metric.context}
        </Source>
      ))}
    </div>
  )
}

export default function MeterOcr() {
  const m = METRICS.meterOcr
  return (
    <Main>
      <ProjectHead project={project} />

      <Block title="Problem">
        <div className="stack measure">
          <p>
            Meter readers photograph electricity meters on their phones, and the utility&apos;s
            billing backend needs the number. The service gets one photo and must return one reading
            with a confidence score, in the same response shape whatever happens, because the
            backend never branches on errors.
          </p>
          <p>
            The original serverless path handled {fmt(m.busiestDay.value)} requests on its busiest
            day, a production peak of {show(m.productionPeak)}, and zero 4xx or 5xx across{' '}
            {fmt(m.weeklyRequests.value)} requests in a measured week. It worked, but at{' '}
            {show(m.p50, 'before')} p50 from the client. My job was to make it fast while preserving
            the caller&apos;s contract.
          </p>
        </div>
        <Sources metrics={[m.busiestDay, m.productionPeak, m.weeklyRequests]} />
      </Block>

      <Block title="What I built">
        <div className="stack measure">
          <p>
            A router function picks the GPU path or the serverless path per request by deterministic
            sha256 bucketing. It falls back on any error or timeout and opens a circuit breaker
            after consecutive failures. Behind it, nginx and a Flask gateway feed {m.engines.value}{' '}
            TensorRT FP16 engines in Triton: meter presence, dial detection, digital-vs-analog, and
            short, medium and long readers for each dial type.
          </p>
        </div>
        <Sources metrics={[m.engines]} />
        <dl className="facts block-figure">
          <div>
            <dt>Input</dt>
            <dd>Field photo, then the hash-bucketed router</dd>
          </div>
          <div>
            <dt>GPU path</dt>
            <dd>nginx, Flask, Triton, TensorRT engines</dd>
          </div>
          <div>
            <dt>Fallback</dt>
            <dd>Serverless path on timeout, error, or open circuit</dd>
          </div>
          <div>
            <dt>Output</dt>
            <dd>Reading and confidence, or NA</dd>
          </div>
        </dl>
        <div className="block-figure">
          <Reading />
        </div>
      </Block>

      <Block title="Trade-offs">
        <div className="stack measure">
          <p>
            Moving the last classifier from ONNX Runtime to TensorRT FP16 was the hardest cut.
            TensorRT refuses a Transpose on a UINT8 input, so the exported graph gets a patch that
            casts first, numerically identical, before conversion. Classifier compute went from{' '}
            {show(m.classifierCompute, 'before')} to {show(m.classifierCompute)}, and throughput
            stopped falling as load rose.
          </p>
          <p>
            On one NVIDIA L4 the box sustains {show(m.sustainedL4)}, {fmt(headroom, 1)}× the
            production peak. The ceiling is the host CPU, not the GPU. Engines are built once per
            GPU architecture and fetched with a sha256 check.
          </p>
        </div>
        <Sources metrics={[m.classifierCompute, m.sustainedL4]} />
      </Block>

      <Block title="What went wrong">
        <div className="incidents">
          <div>
            <h3>The decoder bug</h3>
            <p>
              A CTC decoder that skipped blank frames when checking repeats turned 4777.1 into 47.1.
              The fix is one line. The lesson was a fixed test set every release must reproduce.{' '}
              <Link href="/writing/ctc-blank-frame-bug/">Read the post-mortem</Link>.
            </p>
          </div>
          <div>
            <h3>The throughput cliff</h3>
            <p>
              Throughput fell as load rose because a classifier was still on ONNX Runtime. Moving
              it to TensorRT took throughput from {show(m.throughput, 'before')} to{' '}
              {show(m.throughput)}.{' '}
              <Link href="/writing/tensorrt-uint8-transpose/">Read the write-up</Link>.
            </p>
            <Sources metrics={[m.throughput]} />
          </div>
          <div>
            <h3>The missing archive</h3>
            <p>
              Fire-and-forget archiving lost {m.archiveDrops.value} images to S3 in a burst test.
              Version two spools failures to disk and replays them.
            </p>
            <Sources metrics={[m.archiveDrops]} />
          </div>
          <div>
            <h3>The gap the canary caught</h3>
            <p>
              The shadow-then-canary ladder ran {fmt(m.rolloutRequests.value)} requests with zero
              errors. It also showed the GPU path reading {show(m.canaryGap)} against
              serverless&apos;s {show(m.canaryGap, 'before')}, mostly on analog dials. Rollout
              waited on that measurement.
            </p>
            <Sources metrics={[m.rolloutRequests, m.canaryGap]} />
          </div>
        </div>
      </Block>

      <Block title="Numbers">
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Before and after">
          <table className="results">
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
                <th scope="col">Factor</th>
              </tr>
            </thead>
            <tbody>
              {[m.p50, m.p50AtLoad, m.throughput, m.classifierCompute].map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  <td>{show(r, 'before')}</td>
                  <td>{show(r)}</td>
                  <td>{Math.round(factor(r))}×</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Sources metrics={[m.p50, m.p50AtLoad, m.throughput, m.classifierCompute]} />
        <Numbers
          metrics={[
            m.readingAccuracy,
            m.invalidDetection,
            m.biharAccuracy,
            m.biharP50,
            m.regressionTests,
          ]}
        />
      </Block>

      <Block title="Details">
        <Facts facts={project.facts} />
      </Block>

      <Block title="What I’d do differently">
        <p className="measure-p">
          I would put the repeated-digit decoder cases and a durable archive queue in place before
          the first rollout. Analog dials remain the open problem in both states. Both use the same
          analog readers, so the next gain is model and data work, not infrastructure.
        </p>
      </Block>
      <NextProject project={project} />
    </Main>
  )
}
