/**
 * The seven projects, in index order. Every number here is read from truth.ts.
 * Prose restates facts from the repositories and the write-ups in content/writing.
 */
import { METRICS, PREPRINT_PAGES, SVTRV3_SIZES, TRUTH, factor, fmt, show, type Metric, type Source } from './truth'
import media from './media.json'

export type Figure = 'reading' | 'labs' | 'memory' | 'corpus' | 'paper'
export type Tone = 'red' | 'blue' | 'ink'

export type Proof = {
  /** The number as set on the page, e.g. "23×". */
  value: string
  /** What it counts, in a few words. */
  label: string
  metric: Metric
}

/** A picture or film built by scripts/media.mjs from a file in one of my repositories. */
export type Media = {
  key: keyof typeof media
  alt: string
  caption?: string
}

export type Table = {
  caption: string
  head: string[]
  rows: (string | number)[][]
  /** A column drawn as bars as well as figures, scaled to its largest value. */
  bars?: { column: number; values: number[] }
  context: string
  source: Source
}

export type Project = {
  slug: string
  title: string
  year: string
  /** One sentence for the index. */
  line: string
  /** The field of colour the project's number sits on. */
  tone: Tone
  /** The number shown in the index. */
  index: Proof
  /** The number set across the project page. */
  headline: Proof
  /** A figure drawn from the project's own content, when it has no pictures. */
  figure?: Figure
  /** Pictures and films; the first one stands for the project in the index. */
  media?: Media[]
  table?: Table
  /** Shown on the homepage. */
  selected: boolean
  facts: { term: string; detail: string }[]
  problem: string[]
  /** Heading for the second section: "What I built" or "What I wrote". */
  madeTitle: string
  made: string[]
  /** Rows of the numbers list. */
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
const l = METRICS.lannotex
const s = METRICS.svtr
const f = METRICS.finSentinel

const meterHeadline: Proof = {
  value: `${Math.round(factor(m.p50))}×`,
  label: 'faster end-to-end p50 on the GPU path',
  metric: m.p50,
}

const proof = (metric: Metric, label: string, value = show(metric)): Proof => ({ value, label, metric })

export const PROJECTS: Project[] = [
  {
    slug: 'meter-ocr',
    title: 'Meter OCR',
    year: '2026',
    line: 'One photo in, one reading out, for two state electricity utilities.',
    tone: 'red',
    index: proof(m.busiestDay, 'requests on the busiest day', fmt(m.busiestDay.value)),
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
    slug: 'lannotex',
    title: 'Lannotex',
    year: '2026',
    line: 'A free, offline image-annotation app that keeps your photos on your disk and never slows down.',
    tone: 'blue',
    index: proof(l.tests, 'tests passing in CI, on three operating systems'),
    headline: proof(l.budget, 'edit latency budget, or CI fails the build'),
    media: [
      {
        key: 'lannotex/demo',
        alt: 'Lannotex drawing two boxes and a polygon over a photograph of sailing boats, saving, and moving to the next image.',
        caption: 'Boxes, a polygon, save, next. A screen recording of version 1.0.',
      },
      {
        key: 'lannotex/workspace-light',
        alt: 'The Lannotex workspace in its light theme: a dataset list on the left, three sailboats boxed on the canvas, and an inspector with the selected box’s coordinates on the right.',
        caption: 'The workspace. Coordinates are kept at full resolution, whatever the zoom.',
      },
      {
        key: 'lannotex/workspace-dark',
        alt: 'The Lannotex workspace in its dark theme, with a polygon drawn around a swimming pool and boxes on the loungers beside it.',
        caption: 'The same workspace in the dark theme.',
      },
      {
        key: 'lannotex/home-light',
        alt: 'The Lannotex home screen listing projects, with a button to create a new one.',
        caption: 'Projects live in one SQLite file each.',
      },
    ],
    table: {
      caption: 'Interaction latency on a 200-shape image, before and after the rewrite',
      head: ['Operation', 'Before, p50', 'After, p50', 'Change'],
      rows: [l.validate, l.move, l.undo, l.save].map((r) => [
        r.label.replace(/, p50$/, ''),
        show(r, 'before'),
        show(r),
        `${fmt(Math.round(factor(r)))}×`,
      ]),
      context: l.validate.context,
      source: l.validate.source,
    },
    selected: true,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: 'October 2026 to present' },
      { term: 'Stack', detail: 'Python, PySide6, SQLite, NumPy, Pillow' },
      { term: 'Install', detail: 'pip install lannotex. MIT licence.' },
    ],
    problem: [
      'Annotation tools slow down on dense images, upload your photographs somewhere, or charge for seats. Lannotex is a desktop app for boxes, polygons and classes that keeps every image on your disk, reads and writes LabelMe files, and exports YOLO, COCO, Pascal VOC and CSV.',
    ],
    madeTitle: 'What I built',
    made: [
      'A Qt app on SQLite with a tile pyramid for very large images. A 900-megapixel TIFF reopens in 98 ms and is viewed in 196 MB, because the canvas draws only the tiles the window touches, at the level closest to screen resolution.',
      'Edits cost the shape you touched, not the document. Validation and JSON are memoized per shape, self-intersection sweeps the x axis instead of testing every pair, and undo stores a delta. A 200-shape image that froze for six seconds on every mouse release now answers in 0.2 ms, and CI fails the build if an edit ever exceeds 16 ms.',
      'Every export reports what it skipped and why, instead of silently dropping it. Six releases on PyPI since October 2026, each with Windows, macOS and Linux builds, and a documentation site.',
    ],
    numbers: [l.tests, l.budget, l.reopen, l.memory, l.releases],
    caveat:
      'The first-ever open of a 900-megapixel TIFF still decodes the whole image once, 2.8 s and about 7.5 GB, which the performance notes record as not yet met.',
    links: [
      { label: 'Code on GitHub', href: links.lannotex },
      { label: 'Documentation', href: links.lannotexDocs },
      { label: 'Package on PyPI', href: links.lannotexPypi },
    ],
    next: 'Stream tiles from a native TIFF reader so a cold open never decodes the whole image, and prefetch the tiles around the viewport so the first pan is as fast as the second.',
  },
  {
    slug: 'svtr',
    title: 'SVTR engines',
    year: '2026',
    line: 'Three open CTC recognizers for electricity meters: seven-segment displays, rolling drums, and a nine-view model with a lamp head.',
    tone: 'ink',
    index: proof(s.analogExact, 'exact readings on 4,268 held-out analog meters'),
    headline: proof(s.analogExact, 'exact readings on 4,268 held-out analog meters'),
    media: [
      {
        key: 'svtr/pipeline',
        alt: 'One meter crop travelling through SVTRv3: canvas selection, nine views of the crop, the ViewGate, the three-stage backbone, the lamp head lighting seven-segment lamps over time, and the final reading.',
        caption: 'One crop through SVTRv3, from the repository’s own walk-through film.',
      },
    ],
    table: {
      caption: 'SVTRv3 in six sizes',
      head: ['Size', 'Inference parameters', 'GPU, ms per image', 'CPU, ms per image'],
      rows: SVTRV3_SIZES.rows.map((r) => [r.name, r.params, fmt(r.gpuMs, 1), r.cpuMs]),
      bars: { column: 2, values: SVTRV3_SIZES.rows.map((r) => r.gpuMs) },
      context: SVTRV3_SIZES.context,
      source: SVTRV3_SIZES.source,
    },
    selected: true,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      { term: 'Stack', detail: 'PyTorch, CTC, ONNX Runtime, CUDA, DGX Spark' },
      { term: 'Code', detail: 'Three public repositories under github.com/lourdu-raju.' },
    ],
    problem: [
      'The meter OCR I run at work is private. These are its public counterparts, built from the SVTRv2 paper up: a CTC recognizer with no decoder, so it is cheap to serve, and a release discipline that lets someone else reproduce every number.',
    ],
    madeTitle: 'What I built',
    made: [
      'SVTRv2 for seven-segment displays: six sizes from 3.1M to 54.9M inference parameters, three canvas widths chosen by aspect ratio with one set of weights for all three, bit-exact resume, and ONNX export with a mandatory PyTorch-versus-ONNX-Runtime parity check and a SHA-256 for every graph.',
      'SVTRv2-analog for rolling drums: the released recipe is the default, every report gives a tolerant score the way a meter reader would, and each reading carries a confidence with the threshold that reaches a target accuracy, so the rest can be sent to a person. 86.0% exact and 90.8% tolerant on 4,268 held-out meters.',
      'SVTRv3: nine views of each crop, each countering one failure such as cover glare, blended by a small gate; then a lamp head that outputs blank plus eight lamp states per position and decodes only patterns that are real digits. Lamp targets come from the ordinary digit label, so no segment annotation is needed. 2.1 to 7.8 ms per image on an NVIDIA GB10.',
    ],
    numbers: [s.analogExact, s.analogTolerant, s.analogLatency, s.calibration, s.nanoGpu, s.xlargeGpu, s.views, s.canvases, s.v2Tests],
    caveat:
      'SVTRv2 and SVTRv3 publish sizes, speeds and tests. No accuracy figure for them is recorded in those repositories, so none is shown here.',
    links: [
      { label: 'SVTRv2 on GitHub', href: links.svtrv2 },
      { label: 'SVTRv2-analog on GitHub', href: links.svtrv2Analog },
      { label: 'SVTRv3 on GitHub', href: links.svtrv3 },
    ],
    writeup: 'svtrv2-ard',
    next: 'Publish a held-out accuracy for the digital engines the way the analog one does, and calibrate the confidence so the review threshold needs no table.',
  },
  {
    slug: 'achilles',
    title: 'Achilles',
    year: '2025–2026',
    line: 'Eighteen test-driven labs that rebuild the modern LLM stack, from autograd to mixture of experts.',
    tone: 'red',
    index: proof(METRICS.achilles.tests, 'reference tests passing in CI'),
    headline: proof(METRICS.achilles.tests, 'reference tests passing in CI'),
    figure: 'labs',
    media: [
      {
        key: 'achilles/llm',
        alt: 'Two dense pages of the LLM and GenAI cheat sheet, set in two columns with blue headings.',
        caption: 'LLM and GenAI engineer, 24 pages.',
      },
      {
        key: 'achilles/vision',
        alt: 'Two pages of the vision cheat sheet.',
        caption: 'Vision, 25 pages.',
      },
      {
        key: 'achilles/token',
        alt: 'Two pages of the life-of-a-token sheet.',
        caption: 'The life of a token, 5 pages.',
      },
    ],
    selected: true,
    facts: [
      { term: 'Kind', detail: 'Open-source curriculum' },
      { term: 'Period', detail: '2025 to 2026' },
      { term: 'Stack', detail: 'NumPy, PyTorch, Triton, LaTeX' },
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
      `${METRICS.achilles.labs.value} labs, from reverse-mode autodiff in NumPy to FlashAttention in Triton, DPO, GRPO, quantization and mixture of experts. Every lab ships a handout, an exercise and a reference solution, and asks you to predict a number before you measure it.`,
      'The tests are the teacher. They compare your code against PyTorch or a closed form, check invariants, and include the edge case that catches the usual bug. The AdamW lab has to match PyTorch to 1e-10 over 25 steps; speculative decoding must be exactly lossless. The test suites are themselves mutation-tested, and a script instantiates the lab-five GPT and checks every parameter count quoted in the handouts against the real model.',
      'Three cheat sheets set in LaTeX, 54 pages in all, and a documentation site built and link-checked in the same CI run.',
    ],
    numbers: [METRICS.achilles.labs, METRICS.achilles.tests, METRICS.achilles.ciPassed, METRICS.achilles.cheatSheetPages],
    links: [
      { label: 'Code on GitHub', href: links.achilles },
      { label: 'Documentation', href: 'https://lourdhu02.github.io/achilles/' },
    ],
    writeup: 'achilles-first-principles',
  },
  {
    slug: 'finsentinel',
    title: 'FinSentinelAI',
    year: '2026',
    line: 'A local assistant that answers questions about financial documents with zero external API calls.',
    tone: 'blue',
    index: proof(f.corpus, 'documents in the synthetic test corpus', fmt(f.corpus.value)),
    headline: proof(f.mrr, 'mean reciprocal rank at five over 66 queries, keyword retrieval only'),
    figure: 'corpus',
    selected: false,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      {
        term: 'Stack',
        detail: 'React 19, FastAPI, SQLite FTS5, ChromaDB, SentenceTransformers, Ollama',
      },
    ],
    problem: [
      'Financial documents are the last thing you want to send to a third-party API. The assistant has to answer questions about invoices, receipts and bank statements without anything leaving the machine.',
    ],
    madeTitle: 'What I built',
    made: [
      'Retrieval-augmented generation that stays local: local embeddings, a local vector store and a local LLM. One extractor ingests PDF, CSV, JSON and images, and every answer is traced to a document and a page.',
      'Queries search ChromaDB filtered by user inside the vector store, so one user’s documents can never surface in another user’s answer. A cross-encoder rescores the candidates, and anomaly detection and an invoice verifier run before the model writes the answer.',
      'The test corpus is synthetic on purpose, and the baseline report records its own failures: 29 documents that would not parse, and a non-zero exit so the run cannot be mistaken for a clean one.',
    ],
    numbers: [f.corpus, f.indexed, f.recall, f.mrr, f.retrieval, f.tests],
    caveat:
      'The baseline report says these must not be read as general RAG or financial accuracy: the queries hold exact identifiers and only keyword retrieval ran. The latest CI run, on 1 Nov 2026, failed on a manifest checksum test.',
    links: [{ label: 'Code on GitHub', href: links.finSentinel }],
    writeup: 'finsentinel',
    next: 'Fix the checksum test, run the embedding retriever through the same baseline, and extend evaluation beyond the synthetic corpus before making claims about real documents.',
  },
  {
    slug: 'echome',
    title: 'ECHOME',
    year: '2026',
    line: 'A digital twin that runs entirely on your own machine and is built to remember across sessions.',
    tone: 'ink',
    index: proof(METRICS.echome.scenarios, 'scripted memory scenarios, probed up to 52 turns later'),
    headline: proof(METRICS.echome.scenarios, 'scripted memory scenarios, probed up to 52 turns later'),
    figure: 'memory',
    selected: false,
    facts: [
      { term: 'Role', detail: 'Sole author' },
      { term: 'Period', detail: '2026' },
      { term: 'Stack', detail: 'FastAPI, LangGraph, Qdrant, IRT, Whisper, XTTSv2, Ollama' },
    ],
    problem: [
      'Chat history in a context window is not memory. ECHOME runs entirely on your own machine: it learns how you think through an adaptive personality assessment, sounds like you through a local voice clone, and acts for you through an agent whose memory is tested rather than assumed.',
    ],
    madeTitle: 'What I built',
    made: [
      'A CoALA-style memory with three tiers: episodic memories in Qdrant with recency-decayed retrieval, semantic facts consolidated from those episodes, and procedural patterns mined from how you interact.',
      'A multi-session evaluation in the repository. A fact is planted in one session and probed between 2 and 52 turns later, in 12 scripted scenarios, under three conditions: full memory, episodic memory only, and memory off. The harness writes its report outside version control, so no result is recorded there yet.',
      'An adaptive personality assessment built on Item Response Theory, choosing each next question to maximize Fisher information at the current trait estimate. The README lists its length and error targets as design goals. Speech runs locally too, with Whisper, Resemblyzer and XTTSv2.',
    ],
    numbers: [METRICS.echome.scenarios, METRICS.echome.horizon],
    caveat:
      'The repository’s own status table is honest about this: the evaluation harness is implemented, and its numbers are still unmeasured there. Voice is marked partial.',
    links: [{ label: 'Code on GitHub', href: links.echome }],
    writeup: 'echome',
    next: 'Commit the evaluation report so the recall figures are on the record, then broaden the scenarios to ambiguous and conflicting facts.',
  },
  {
    slug: 'no-final-save',
    title: 'No Final Save',
    year: '2026',
    line: 'A preprint on what identity and self-preservation mean for AI agents built never to shut down.',
    tone: 'red',
    index: proof(PREPRINT_PAGES, 'pages, published on PhilArchive', String(PREPRINT_PAGES.value)),
    headline: proof(PREPRINT_PAGES, 'pages, published on PhilArchive', String(PREPRINT_PAGES.value)),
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
export const MEDIA = media
