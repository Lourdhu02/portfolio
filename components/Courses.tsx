import Link from 'next/link'
import { COURSES, METRICS } from '@/content/truth'
import { Icon } from './Icon'
import { SourceLink } from './Source'

/** Finished courses; the unfinished ones are listed under In progress. */
export const FINISHED_COURSES = COURSES.filter((course) => !course.inProgress)

/** Courses I wrote, each on a card with what it has on record. */
export function Courses() {
  return (
    <section className="courses" id="courses" aria-labelledby="courses-title">
      <div className="grid block courses-head">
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
          <ol className="course-list">
            {FINISHED_COURSES.map((course, i) => (
              <li className={`card course-card${i === 0 ? ' tone-red' : ''}`} key={course.slug}>
                <p className="card-label">
                  <Icon name="graduation-cap" />
                  Course
                </p>
                <h3 className="course-title display">
                  <a className="card-cover" href={course.href} rel="noreferrer">
                    {course.title}
                  </a>
                </h3>
                <p>{course.line}</p>
                {course.caveat ? <p className="caption course-caveat">{course.caveat}</p> : null}
                <div className="course-facts">
                  {course.facts.map((fact) => (
                    <div key={fact.label} className="course-fact">
                      <p className="course-value display">{fact.value}</p>
                      <p className="caption source">
                        <span>{fact.label}.</span> <SourceLink source={fact.source} />
                      </p>
                    </div>
                  ))}
                </div>
                <Icon name="arrow-up-right" className="card-arrow" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
