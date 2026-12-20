import type { ReactNode } from 'react'
import type { Metric, Source as SourceRecord } from '@/content/truth'
import { withBase } from '@/lib/path'

/** The word "Source", linked. Private sources open a short note in place. */
export function SourceLink({ source }: { source: SourceRecord }) {
  if (source.url) {
    const external = source.url.startsWith('http')
    return (
      <a
        href={withBase(source.url)}
        aria-label={`Source: ${source.name}, ${source.path}`}
        {...(external ? { rel: 'noreferrer' } : {})}
      >
        Source
      </a>
    )
  }
  return (
    <details className="source-note">
      <summary>Source</summary>
      <span>
        {source.name}/{source.path}. Recorded in a private repository.
      </span>
    </details>
  )
}

/** How a number was measured, in one grey line, with its source. */
export function Source({ metric, children }: { metric: Metric; children?: ReactNode }) {
  return (
    <div className="caption source">
      <span>{children ?? metric.context}</span> <SourceLink source={metric.source} />
    </div>
  )
}
