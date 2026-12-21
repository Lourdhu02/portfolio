import Link from 'next/link'
import { COURSES, METRICS } from '@/content/truth'
import type { Media } from '@/content/projects'
import { MediaFigure } from './Media'
import { SourceLink } from './Source'

/** Diagrams from the from-scratch course, each drawn by the script beside it. */
const DIAGRAMS: Media[] = [
  {
    key: 'courses/loss',
    alt: 'A bowl-shaped mean-squared-error surface over two weights, with the path of gradient descent drawn down to its minimum, beside the same surface seen from above as contours.',
    caption: 'Linear regression: the loss surface and the path gradient descent takes down it.',
  },
  {
    key: 'courses/block',
    alt: 'One pre-norm Transformer block drawn as boxes: input, layer norm, multi-head attention, a residual add, layer norm, the feed-forward network, a residual add, output.',
    caption: 'One Transformer block, pre-norm, with its two residual skips.',
  },
  {
    key: 'courses/margin',
    alt: 'Two classes of points separated by a support-vector machine, with the margin drawn as two parallel lines either side of the boundary.',
    caption: 'A support-vector machine and its margin.',
  },
  {
    key: 'courses/attention',
    alt: 'A heat map of attention weights from each query position to each key position.',
    caption: 'Attention weights as a heat map.',
  },
]

/** Courses I wrote, with what each one has on record. */
export function Courses() {
  return (
    <section className="courses" id="courses" aria-labelledby="courses-title">
      <div className="grid block courses-head tone-red">
        <h2 className="meta" id="courses-title">
          Courses
        </h2>
        <div className="body">
          <p className="lead os-lead">
            Written to learn things properly: derive it, draw it, build it, and let a test say whether it
            is right.
          </p>
          <p className="measure-p courses-achilles">
            The largest is{' '}
            <Link className="line-link" href="/work/achilles/">
              Achilles
            </Link>
            , {METRICS.achilles.labs.value} labs with {METRICS.achilles.tests.value} reference tests. The
            rest are below, with what each has on record.
          </p>
        </div>
      </div>
      <div className="grid block">
        <h2 className="meta">Drawn by code</h2>
        <div className="full diagrams">
          {DIAGRAMS.map((item) => (
            <MediaFigure key={item.key} item={item} sizes="(min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
        <p className="body caption">
          Four of the 46 diagrams in Machine Learning, From Scratch. Each is regenerated in CI by the
          script beside it, so a diagram can never drift from the code it explains.
        </p>
      </div>
      <ol className="course-list">
        {COURSES.map((course) => (
          <li className="grid course-row" key={course.slug}>
            <div className="meta course-facts">
              {course.facts.map((fact) => (
                <div key={fact.label} className="course-fact">
                  <p className="course-value display">{fact.value}</p>
                  <p className="caption source">
                    <span>{fact.label}.</span> <SourceLink source={fact.source} />
                  </p>
                </div>
              ))}
            </div>
            <div className="body">
              <h3 className="notes-title display">
                <a href={course.href} rel="noreferrer">
                  {course.title}
                </a>
              </h3>
              <p className="notes-summary">{course.line}</p>
              {course.caveat ? <p className="caption course-caveat">{course.caveat}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
