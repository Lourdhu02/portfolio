import Link from 'next/link'
import { CONTRIBUTIONS, METRICS, RECEIVED, SOCIAL_SOURCES, TRUTH, fmt } from '@/content/truth'
import { getStats } from '@/lib/stats'
import { Icon } from './Icon'
import { Roll, fitStyle } from './Roll'
import { Source, SourceLink } from './Source'
import { displayDate } from '@/lib/site'

/**
 * Open source as it stands: one package people install and now contribute to,
 * and one change merged into somebody else's project. The five tools with no
 * result yet are listed under In progress.
 */
export async function OpenSource() {
  const stats = await getStats()
  const { links } = TRUTH.identity
  const lannotex = METRICS.lannotex
  return (
    <section className="open-source" id="open-source" aria-labelledby="open-source-title">
      <div className="grid block os-head">
        <h2 className="meta" id="open-source-title">
          Open source
        </h2>
        <div className="body">
          <p className="lead os-lead">
            One package people install, and a change merged into Roboflow supervision.
          </p>
          <dl className="stat-cards">
            <div className="card stat-card tone-ink">
              <dt className="card-label">
                <Icon name="download" />
                Lannotex downloads, last month
              </dt>
              <dd className="stat-value display" style={fitStyle(fmt(stats.downloads))}>
                <Roll value={fmt(stats.downloads)} />
              </dd>
              <dd className="caption source">
                <span>{stats.pypiFallback ? 'Last verified snapshot.' : 'At the last build.'}</span>{' '}
                <SourceLink source={SOCIAL_SOURCES.pypistats} />
              </dd>
            </div>
            <div className="card stat-card">
              <dt className="card-label">
                <Icon name="package" />
                Lannotex downloads since the first release
              </dt>
              <dd className="stat-value display" style={fitStyle(fmt(lannotex.downloads.value))}>
                <Roll value={fmt(lannotex.downloads.value)} />
              </dd>
              <dd className="caption source">
                <span>Without mirrors, to 21 Dec 2026.</span>{' '}
                <SourceLink source={lannotex.downloads.source} />
              </dd>
            </div>
            <div className="card stat-card">
              <dt className="card-label">
                <Icon name="code-xml" />
                Public repositories
              </dt>
              <dd className="stat-value display" style={fitStyle(String(stats.repos))}>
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
            , an offline annotation app on PyPI since October 2026: {lannotex.releases.value} releases,{' '}
            {lannotex.tests.value} tests, and a latency gate in CI.
          </p>
          <div className="sources">
            <Source metric={lannotex.releases} />
            <Source metric={lannotex.tests} />
          </div>
          <ul className="contrib-list">
            {RECEIVED.map((item) => (
              <li className="card contrib-card" key={item.url}>
                <p className="card-label">
                  <Icon name="git-merge" />
                  Merged {displayDate(item.merged)}
                </p>
                <h3 className="contrib-title">
                  <a href={item.url} rel="noreferrer">
                    First outside contribution, by {item.author}
                  </a>
                </h3>
                <p>{item.title}.</p>
                <p className="caption">{item.change}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid block">
        <h2 className="meta">Merged elsewhere</h2>
        <div className="body">
          <ul className="contrib-list">
            {CONTRIBUTIONS.map((item) => (
              <li className="card contrib-card" key={item.url}>
                <p className="card-label">
                  <Icon name="git-merge" />
                  Merged {displayDate(item.merged)}
                </p>
                <h3 className="contrib-title">
                  <a href={item.url} rel="noreferrer">
                    {item.project}
                  </a>
                </h3>
                <p>{item.title}.</p>
                <p className="caption">{item.change}</p>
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
