import { factor, fmt, show, type Metric } from '@/content/truth'
import { Source } from './Source'

/** A project's numbers: each with what it measures, how, and where it is recorded. */
export function Numbers({ metrics }: { metrics: Metric[] }) {
  return (
    <ul className="numbers">
      {metrics.map((metric) => (
        <li key={metric.label}>
          <p className="numbers-value display">{show(metric)}</p>
          <div>
            <p>{metric.label}</p>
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
