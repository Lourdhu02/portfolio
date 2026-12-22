import { factor, fmt, show, type Metric } from '@/content/truth'
import type { IconName } from '@/lib/icons'
import { Icon } from './Icon'
import { Source } from './Source'

/** The icon beside a number's label, from what it counts. */
function unitIcon(unit: string): IconName {
  if (unit === 'ms') return 'timer'
  if (/\/s$/.test(unit)) return 'zap'
  if (['%', 'pp', 'ECE', 'MRR@5', 'recall@5'].includes(unit)) return 'target'
  if (unit === 'tests') return 'circle-check'
  if (['requests', 'views', 'downloads'].includes(unit)) return 'activity'
  if (unit === 'MB') return 'hard-drive'
  return 'chart-no-axes-column'
}

/** A project's numbers as small cards: what each measures, the number, how, and where it is recorded. */
export function Numbers({ metrics }: { metrics: Metric[] }) {
  return (
    <ul className="numbers">
      {metrics.map((metric) => (
        <li className="card stat-card" key={metric.label}>
          <p className="card-label">
            <Icon name={unitIcon(metric.unit)} />
            {metric.label}
          </p>
          <p className="numbers-value display">{show(metric)}</p>
          <div>
            {metric.before !== undefined ? (
              <p className="caption">
                Before: {show(metric, 'before')}
                {metric.before !== 0 && metric.unit !== '%'
                  ? `. Factor: ${fmt(Math.round(factor(metric)))}×`
                  : ''}
                .
              </p>
            ) : null}
            <Source metric={metric} />
          </div>
        </li>
      ))}
    </ul>
  )
}
