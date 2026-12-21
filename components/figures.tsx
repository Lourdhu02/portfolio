import { useId } from 'react'
import { METRICS, PREPRINT_PAGES, TRUTH, fmt } from '@/content/truth'
import type { Project } from '@/content/projects'
import { MediaStill } from './Media'
import { Reading } from './Reading'

/** The 18 Achilles labs, in order, as named in the write-up. */
const LABS = [
  'Autograd',
  'Training core',
  'Napkin math',
  'Tokenizer',
  'Transformer',
  'Attention kernels',
  'KV cache and sampling',
  'Scaling laws',
  'Parallelism',
  'LoRA',
  'DPO',
  'GRPO',
  'Quantization',
  'Speculative decoding',
  'Eval statistics',
  'Interpretability',
  'Retrieval',
  'Mixture of experts',
]

const DOCUMENTS = [
  'Invoices',
  'Salary slips',
  'Bank statements',
  'GST returns',
  'Purchase orders',
  'Credit notes',
  'Debit notes',
]

function Labs() {
  return (
    <div className="fig fig-labs">
      <p className="fig-head display">{METRICS.achilles.labs.value} labs</p>
      <ol className="fig-columns">
        {LABS.map((lab) => (
          <li key={lab}>{lab}</li>
        ))}
      </ol>
    </div>
  )
}

/** Twelve scenarios in three conditions, drawn empty: the harness exists, its report is not on record. */
function Memory() {
  const conditions = ['Full memory', 'Episodic only', 'Memory off']
  return (
    <div className="fig fig-memory">
      {conditions.map((condition) => (
        <div key={condition}>
          <p className="fig-label">{condition}</p>
          <div className="marks">
            {Array.from({ length: METRICS.echome.scenarios.value }, (_, i) => (
              <i key={i} className="mark" />
            ))}
          </div>
        </div>
      ))}
      <p className="fig-label">
        {METRICS.echome.scenarios.value} scenarios, probed 2 to {METRICS.echome.horizon.value} turns later. Results
        not yet recorded.
      </p>
    </div>
  )
}

function Corpus() {
  const pattern = useId()
  return (
    <div className="fig fig-corpus">
      <svg viewBox="0 0 400 160" role="presentation" className="corpus-field">
        <defs>
          <pattern id={pattern} width="8" height="8" patternUnits="userSpaceOnUse">
            <rect x="2" y="2" width="4" height="4" fill="#111111" />
          </pattern>
        </defs>
        {/* 50 columns by 20 rows: one mark per document. */}
        <rect width="400" height="160" fill={`url(#${pattern})`} />
      </svg>
      <p className="fig-label">
        {fmt(METRICS.finSentinel.corpus.value)} synthetic documents, 10 layouts
      </p>
      <ul className="fig-inline">
        {DOCUMENTS.map((kind) => (
          <li key={kind}>{kind}</li>
        ))}
      </ul>
    </div>
  )
}

function Paper() {
  const paper = TRUTH.publications[0]
  return (
    <div className="fig fig-paper">
      <p className="fig-head display">No Final Save</p>
      <p className="fig-sub">Identity, Consciousness, and the Machine That Never Shuts Down</p>
      <p className="fig-label">
        {paper.venue}, {paper.year}. {PREPRINT_PAGES.value} pages.
      </p>
    </div>
  )
}

/**
 * What stands for a project: its first picture where it has one, otherwise
 * a figure made from its own content.
 */
export function ProjectFigure({ project, id }: { project: Project; id?: string }) {
  if (project.media?.length) return <MediaStill item={project.media[0]} sizes="(min-width: 1280px) 25vw, 100vw" />
  const kind = project.figure
  if (kind === 'reading') return <Reading still id={id} />
  if (kind === 'labs') return <Labs />
  if (kind === 'memory') return <Memory />
  if (kind === 'corpus') return <Corpus />
  return <Paper />
}
