import Link from 'next/link'
import { CONTRIBUTIONS, METRICS, SOCIAL_SOURCES, TOOLS, TRUTH, fmt } from '@/content/truth'
import { getStats } from '@/lib/stats'
import { Roll } from './Roll'
import { Source, SourceLink } from './Source'
import { displayDate } from '@/lib/site'

/**
 * Open source as it stands: one package people install, five tools built as a
 * family with no results yet, and one change merged into somebody else's project.
 */
export async function OpenSource() {
  const stats = await getStats()
  const tests = TOOLS.reduce((sum, tool) => sum + tool.tests, 0)
  const { links } = TRUTH.identity
  return (
    <section className="open-source" id="open-source" aria-labelledby="open-source-title">
      <div className="grid block os-head tone-ink">
        <h2 className="meta" id="open-source-title">
          Open source
        </h2>
        <div className="body">
          <p className="lead os-lead">
            One package people install, five tools built as a family in December, and a change merged
            into Roboflow supervision.
          </p>
          <dl className="os-stats">
            <div>
              <dt className="caption">Lannotex downloads, last month</dt>
              <dd className="display">
                <Roll value={fmt(stats.downloads)} />
              </dd>
              <dd className="caption source">
                <span>{stats.pypiFallback ? 'Last verified snapshot.' : 'At the last build.'}</span>{' '}
                <SourceLink source={SOCIAL_SOURCES.pypistats} />
              </dd>
            </div>
            <div>
              <dt className="caption">Tests passing across the five tools</dt>
              <dd className="display">
                <Roll value={fmt(tests)} />
              </dd>
              <dd className="caption">On Ubuntu, Windows and macOS with Python 3.11 to 3.13.</dd>
            </div>
            <div>
              <dt className="caption">Public repositories</dt>
              <dd className="display">
                <Roll value={String(stats.repos)} />
              </dd>
              <dd className="caption source">
                <span>{stats.githubFallback ? 'Last verified snapshot.' : 'At the last build.'}</span>{' '}
                <SourceLink source={SOCIAL_SOURCES.github} />
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid block">
        <h2 className="meta">Installed</h2>
        <div className="body">
          <p className="lead measure-p">
            <Link className="line-link" href="/work/lannotex/">
              Lannotex
            </Link>
            , an offline annotation app on PyPI since October 2026: {METRICS.lannotex.releases.value} releases,{' '}
            {METRICS.lannotex.tests.value} tests, and a latency gate in CI.
          </p>
          <div className="sources">
            <Source metric={METRICS.lannotex.releases} />
          </div>
        </div>
      </div>

      <div className="grid block">
        <h2 className="meta">Five tools, one family</h2>
        <div className="body">
          <p className="measure-p">
            Each has the same shape: a short command, JSON output with a schema, typed code, tests on a
            nine-way matrix, decision records, and a roadmap with a rule for when to stop. None has a
            measured result yet, and none is on PyPI. Their READMEs say so first.
          </p>
          <ol className="tools">
            {TOOLS.map((tool) => (
              <li key={tool.repo} className="tool">
                <p className="tool-command display">{tool.command}</p>
                <h3 className="tool-name">
                  <a href={`https://github.com/Lourdhu02/${tool.repo}`} rel="noreferrer">
                    {tool.repo}
                  </a>
                </h3>
                <p className="tool-line">{tool.line}</p>
                <p className="caption tool-status">{tool.status}</p>
                <p className="caption source">
                  <span>{tool.tests} tests passing.</span> <SourceLink source={tool.source} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="grid block">
        <h2 className="meta">Merged elsewhere</h2>
        <div className="body">
          <ul className="timeline">
            {CONTRIBUTIONS.map((item) => (
              <li key={item.url}>
                <p className="caption">{displayDate(item.merged)}</p>
                <div>
                  <h3>
                    <a href={item.url} rel="noreferrer">
                      {item.project}
                    </a>
                  </h3>
                  <p className="timeline-text">{item.title}.</p>
                  <p className="caption">{item.change}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="block-note">
            <a className="line-link" href={links.github} rel="noreferrer">
              Everything else on GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
