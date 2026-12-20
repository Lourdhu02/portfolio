import { useId } from 'react'
import { METRICS, PREPRINT_PAGES, TRUTH, fmt } from '@/content/truth'
import type { Figure } from '@/content/projects'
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

function Ard() {
  return (
    <div className="fig fig-ard">
      <p className="fig-label">Routing</p>
      <ol className="chain">
        <li>Crop</li>
        <li className="chain-new">Learned resize bin</li>
        <li>SVTRv2</li>
      </ol>
      <p className="fig-label">Distillation, training only</p>
      <ol className="chain">
        <li>Semantic guidance</li>
        <li className="chain-new">Viterbi alignment</li>
        <li>CTC head</li>
      </ol>
      <p className="fig-label">Served model</p>
      <p className="fig-head display">Byte-identical</p>
    </div>
  )
}

function Recall() {
  const marks = (filled: number) =>
    Array.from({ length: 12 }, (_, i) => (
      <i key={i} className={i < filled ? 'mark mark-on' : 'mark'} />
    ))
  return (
    <div className="fig fig-recall">
      <p className="fig-label">With memory, 11 of 12 scenarios</p>
      <div className="marks">{marks(11)}</div>
      <p className="fig-label">Memory off, 0 of 12</p>
      <div className="marks">{marks(0)}</div>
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

/** Each project's figure, made from that project's own content. */
export function ProjectFigure({ kind, id }: { kind: Figure; id?: string }) {
  if (kind === 'reading') return <Reading still id={id} />
  if (kind === 'labs') return <Labs />
  if (kind === 'ard') return <Ard />
  if (kind === 'recall') return <Recall />
  if (kind === 'corpus') return <Corpus />
  return <Paper />
}
