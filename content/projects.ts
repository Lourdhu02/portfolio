/**
 * The six projects, in index order. Every number here is read from truth.ts.
 * Prose restates facts from the project write-ups in content/writing.
 */
import { METRICS, PREPRINT_PAGES, TRUTH, factor, fmt, show, type Metric } from './truth'

export type Figure = 'reading' | 'labs' | 'ard' | 'recall' | 'corpus' | 'paper'

export type Proof = {
  /** The number as set on the page, e.g. "23×". */
  value: string
  /** What it counts, in a few words. */
  label: string
  metric: Metric
}

export type Project = {
  slug: string
  title: string
  year: string
  /** One sentence for the index. */
  line: string
  /** The number shown in the index. */
  index: Proof
  /** The number set across the project page. */
  headline: Proof
  figure: Figure
  /** Shown on the homepage. */
  selected: boolean
  facts: { term: string; detail: string }[]
  problem: string[]
  /** Heading for the second section: "What I built" or "What I wrote". */
  madeTitle: string
  made: string[]
  /** Rows of the numbers table. */
  numbers: Metric[]
  /** Said plainly under the numbers when a result is still missing. */
  caveat?: string
  links: { label: string; href: string }[]
  /** Slug of the long write-up in content/writing. */
  writeup?: string
  next?: string
}

const { links } = TRUTH.identity
const m = METRICS.meterOcr

const meterHeadline: Proof = {
  value: `${Math.round(factor(m.p50))}×`,
  label: 'faster end-to-end p50 on the GPU path',
  metric: m.p50,
}

export const PROJECTS: Project[] = [
  {
    slug: 'meter-ocr',
    title: 'Meter OCR',
    year: '2026',
    line: 'One photo in, one reading out, for two state electricity utilities.',
    index: {
      value: fmt(m.busiestDay.value),
      label: 'requests on the busiest day',
      metric: m.busiestDay,
    },
    headline: meterHeadline,
    figure: 'reading',
    selected: true,
    facts: [
      { term: 'Role', detail: 'Machine learning engineer, owner end to end' },
      { term: 'Period', detail: '2026 to present' },
      { term: 'Stack', detail: 'Triton, TensorRT FP16, SVTRv2, YOLO26-OBB, MobileViTv2, AWS' },
      {
        term: 'Code',
        detail: 'Private production system. Measurements and method are documented on this page.',
      },
    ],
    problem: [],
    madeTitle: 'What I built',
    made: [],
    numbers: [],
    links: [],
  },
  {
    slug: 'achilles',
    title: 'Achilles',
    year: '2025–2026',
    line: 'Eighteen test-driven labs that rebuild the modern LLM stack, from autograd to mixture of experts.',
    index: {
      value: String(METRICS.achilles.tests.value),
      label: 'reference tests passing in CI',
      metric: METRICS.achilles.tests,
    },
    headline: {
      value: String(METRICS.achilles.tests.value),
      label: 'reference tests passing in CI',
      metric: METRICS.achilles.tests,
    },
    figure: 'labs',
    selected: true,
    facts: [
      { term: 'Kind', detail: 'Open-source curriculum' },
      { term: 'Period', detail: '2025 to 2026' },
      { term: 'Stack', detail: 'NumPy, PyTorch, Triton' },
      {
        term: 'Runs on',
        detail:
          'A laptop CPU for every lab. An 8 GB GPU unlocks pretraining, Triton on the GPU, LoRA and DPO on a 0.5B model.',
      },
    ],
    problem: [
      'Most AI learning material is either a library call or a paper with no runnable code. Achilles sits in between: you implement each piece of a modern model yourself, and a test tells you whether it is actually right.',
    ],
    madeTitle: 'What I built',
    made: [
      `${METRICS.achilles.labs.value} labs, from reverse-mode autodiff in NumPy to FlashAttention in Triton, DPO, GRPO, quantization and mixture of experts. Every lab ships a handout, an exercise and a reference solution.`,
      'The tests are the teacher. They compare your code against PyTorch or a closed form, check invariants, and include the edge case that catches the usual bug. The AdamW lab, for example, has to match PyTorch to 1e-10 over 25 steps.',
    ],
    numbers: [METRICS.achilles.labs, METRICS.achilles.tests],
    links: [{ label: 'Code and docs on GitHub', href: links.achilles }],
    writeup: 'achilles-first-principles',
  },
  {
    slug: 'svtrv2-ard',
    title: 'SVTRv2-ARD',
    year: '2026',
    line: 'Adaptive routing and distillation for a CTC text recognizer, with the served model left byte-identical.',
    index: {
      value: String(METRICS.svtrv2.tests.value),
      label: 'tests passing, 17 of them for ARD',
      metric: METRICS.svtrv2.tests,
    },
    headline: {
      value: String(METRICS.svtrv2.tests.value),
      label: 'tests passing, 17 of them for ARD',
      metric: METRICS.svtrv2.tests,
    },
    figure: 'ard',
    selected: true,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      { term: 'Stack', detail: 'PyTorch, CTC, LMDB, Union14M-L, pytest' },
    ],
    problem: [
      'SVTRv2 (ICCV 2025) showed that a CTC-only text recognizer can beat encoder-decoder models. CTC models are fast and simple to serve, so anything that improves them without touching the served graph is worth a lot in production.',
    ],
    madeTitle: 'What I built',
    made: [
      'First, a paper-first reimplementation checked line by line against the official OpenOCR SVTRv2: multi-size resizing, the feature rearrangement module, the train-only semantic guidance module, the local and global mixing rules, no positional encoding, and W/4 timesteps. The data layer reads the 3.2M usable Union14M-L samples straight from LMDB.',
      'Then ARD, two ideas that leave inference as cheap as the baseline. Adaptive routing learns which resize bin each crop goes to, where the paper hard-codes it by aspect ratio. Distillation moves what the semantic guidance module knows into the CTC head, using a Viterbi alignment that is checked against exhaustive brute-force enumeration.',
      'Both ship behind flags and default off. The exported model stays byte-identical to the baseline, so serving cost cannot change.',
    ],
    numbers: [METRICS.svtrv2.tests],
    caveat:
      'No checkpoint has been trained on the full benchmark suite yet, so there are no accuracy numbers here. The tests establish that the implementation is correct. The results will be published either way.',
    links: [{ label: 'Code on GitHub', href: links.svtrv2 }],
    writeup: 'svtrv2-ard',
    next: 'Train the benchmark baseline before the ARD ablation grid. Tests establish implementation correctness; accuracy still needs to be measured.',
  },
  {
    slug: 'echome',
    title: 'ECHOME',
    year: '2026',
    line: 'A digital twin that runs entirely on your own machine and remembers across sessions.',
    index: {
      value: show(METRICS.echome.memoryRecall),
      label: 'multi-session memory recall, against 0% with memory off',
      metric: METRICS.echome.memoryRecall,
    },
    headline: {
      value: show(METRICS.echome.memoryRecall),
      label: 'multi-session memory recall, against 0% with memory off',
      metric: METRICS.echome.memoryRecall,
    },
    figure: 'recall',
    selected: true,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      { term: 'Stack', detail: 'FastAPI, LangGraph, Qdrant, IRT, Whisper, XTTSv2, Ollama' },
    ],
    problem: [
      'Chat history in a context window is not memory. ECHOME runs entirely on your own machine: it learns how you think through an adaptive personality assessment, sounds like you through a local voice clone, and acts for you through an agent whose memory is tested, not assumed.',
    ],
    madeTitle: 'What I built',
    made: [
      'A CoALA-style memory with three tiers: episodic memories in Qdrant with recency-decayed retrieval, semantic facts consolidated from those episodes, and procedural patterns mined from how you interact.',
      'A multi-session evaluation in the repository. A fact is planted in one session and probed between 2 and 52 turns later. With memory on, the needed fact is recalled in 11 of 12 scenarios. With memory off, in none.',
      'An adaptive personality assessment built on Item Response Theory. It picks each next question to maximize Fisher information at the current trait estimate, which makes the test 70% shorter while keeping standard error under 0.32 across 8 traits. Speech runs locally too, with Whisper, Resemblyzer and XTTSv2.',
    ],
    numbers: [METRICS.echome.memoryRecall, METRICS.echome.assessmentCut],
    links: [{ label: 'Code on GitHub', href: links.echome }],
    writeup: 'echome',
    next: 'Broaden the memory evaluation beyond the current scripted scenarios, especially ambiguous and conflicting facts.',
  },
  {
    slug: 'finsentinel',
    title: 'FinSentinelAI',
    year: '2026',
    line: 'A local assistant that answers questions about financial documents with zero external API calls.',
    index: {
      value: fmt(METRICS.finSentinel.corpus.value),
      label: 'documents in the synthetic test corpus',
      metric: METRICS.finSentinel.corpus,
    },
    headline: {
      value: fmt(METRICS.finSentinel.corpus.value),
      label: 'documents in the synthetic test corpus',
      metric: METRICS.finSentinel.corpus,
    },
    figure: 'corpus',
    selected: false,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      {
        term: 'Stack',
        detail: 'React, FastAPI, ChromaDB, SentenceTransformers, cross-encoder, Ollama',
      },
    ],
    problem: [
      'Financial documents are the last thing you want to send to a third-party API. The assistant has to answer questions about invoices, receipts and bank statements without anything leaving the machine.',
    ],
    madeTitle: 'What I built',
    made: [
      'Retrieval-augmented generation that stays local: local embeddings, a local vector store and a local LLM. One extractor ingests PDF, CSV, JSON and images.',
      'Queries search ChromaDB filtered by user inside the vector store, so one user’s documents can never surface in another user’s answer. A cross-encoder rescores the candidates, and anomaly detection and an invoice verifier run before the model writes the answer.',
      'The test corpus is synthetic on purpose. It exists so retrieval can be measured on documents that look real without exposing anyone’s real finances.',
    ],
    numbers: [METRICS.finSentinel.corpus],
    links: [{ label: 'Code on GitHub', href: links.finSentinel }],
    writeup: 'finsentinel',
    next: 'Measure retrieval and answer quality separately, and extend evaluation beyond the synthetic corpus before making claims about real documents.',
  },
  {
    slug: 'no-final-save',
    title: 'No Final Save',
    year: '2026',
    line: 'A preprint on what identity and self-preservation mean for AI agents built never to shut down.',
    index: {
      value: String(PREPRINT_PAGES.value),
      label: 'pages, published on PhilArchive',
      metric: PREPRINT_PAGES,
    },
    headline: {
      value: String(PREPRINT_PAGES.value),
      label: 'pages, published on PhilArchive',
      metric: PREPRINT_PAGES,
    },
    figure: 'paper',
    selected: false,
    facts: [
      { term: 'Kind', detail: 'Preprint, PhilArchive' },
      { term: 'Year', detail: '2026' },
      { term: 'Published as', detail: 'S. L. R. Bandhanadam' },
      { term: 'Length', detail: '23 pages, 51 references, and runnable companion code' },
    ],
    problem: [
      'The paper asks what identity and self-preservation mean for AI agents that are built never to shut down. Such agents get paused, serialized, copied and resumed on different hardware.',
    ],
    madeTitle: 'What I wrote',
    made: [
      'A causal-continuity criterion for identity: a formal criterion for when a resumed agent is the same agent, based on causal continuity and not on matching weights or matching behaviour.',
      'A proof that terminal self-preservation (wanting to persist for its own sake) and instrumental self-preservation (persisting only to finish a task) cannot be told apart from behaviour alone.',
      'A developmental safety model for persistent agents, since watching behaviour cannot settle the question.',
    ],
    numbers: [PREPRINT_PAGES],
    links: [{ label: 'Read the preprint on PhilArchive', href: links.preprint }],
    writeup: 'no-final-save',
  },
]

export const project = (slug: string) => PROJECTS.find((p) => p.slug === slug)
export const selectedProjects = PROJECTS.filter((p) => p.selected)
export const HERO_PROOF = meterHeadline
