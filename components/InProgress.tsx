import { COURSES, TOOLS, fmt } from '@/content/truth'
import { Icon } from './Icon'
import { SourceLink } from './Source'

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
/** 5 → "five"; past ten, the figure. */
const count = (n: number) => WORDS[n] ?? String(n)

/**
 * Work that is started but has no measured result yet, in one compact list of cards:
 * the five tools, then the unfinished courses. Every caveat their READMEs
 * state is kept, and every count links to its source.
 */
export function InProgress() {
  const courses = COURSES.filter((course) => course.inProgress)
  const tests = TOOLS.reduce((sum, tool) => sum + tool.tests, 0)
  return (
    <section className="grid block in-progress" id="in-progress" aria-labelledby="in-progress-title">
      <h2 className="meta" id="in-progress-title">
        In progress
      </h2>
      <div className="body">
        <p className="measure-p">
          Started, with tests or a plan in place, but nothing measured yet. The {count(TOOLS.length)} tools
          share one shape: a short command, JSON output with a schema, typed code, tests on Ubuntu,
          Windows and macOS with Python 3.11 to 3.13, decision records, and a roadmap with a rule for
          when to stop. Between them they pass {fmt(tests)} tests, all on synthetic inputs, and none is
          on PyPI.
        </p>
        <ul className="progress-list">
          {TOOLS.map((tool) => (
            <li key={tool.repo} className="card progress-item">
              <p className="card-label">
                <Icon name="wrench" />
                Tool
              </p>
              <h3 className="progress-name">
                <a href={`https://github.com/Lourdhu02/${tool.repo}`} rel="noreferrer">
                  {tool.repo}
                </a>{' '}
                <span className="caption progress-kind">
                  <code>{tool.command}</code>
                </span>
              </h3>
              <p className="progress-line">{tool.line}</p>
              <p className="caption source">
                <span>
                  {tool.status} {tool.tests} tests passing.
                </span>{' '}
                <SourceLink source={tool.source} />
              </p>
            </li>
          ))}
          {courses.map((course) => (
            <li key={course.slug} className="card progress-item">
              <p className="card-label">
                <Icon name="hourglass" />
                Course
              </p>
              <h3 className="progress-name">
                <a href={course.href} rel="noreferrer">
                  {course.title}
                </a>
              </h3>
              <p className="progress-line">{course.line}</p>
              {course.caveat ? <p className="caption">{course.caveat}</p> : null}
              {course.facts.map((fact) => (
                <p key={fact.label} className="caption source">
                  <span>
                    {fact.value} {fact.label}.
                  </span>{' '}
                  <SourceLink source={fact.source} />
                </p>
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
