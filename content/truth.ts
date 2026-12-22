/**
 * The one place the site's claims live.
 *
 * Rule: a number reaches the page only through this file, and a number is in
 * this file only if a repository backs it. Every metric says what was measured
 * (`context`) and where the measurement is recorded (`source`), and the UI
 * prints that next to the number. Change a figure here and every page follows.
 */

export type Source = {
  /** Short name shown on the page, e.g. "triton-server". */
  name: string
  /** File inside that source that records the figure. */
  path: string
  /** Public link. Omitted for private repos, which the page labels as such. */
  url?: string
}

export type Metric = {
  value: number
  /** Baseline, when the claim is an improvement. */
  before?: number
  unit: string
  /** Decimal places to display. */
  decimals?: number
  label: string
  /** How it was measured, in one plain sentence. */
  context: string
  source: Source
}

const triton = (path: string): Source => ({ name: 'triton-server', path })
const gh = (repo: string, path: string): Source => ({
  name: repo,
  path,
  url: `https://github.com/Lourdhu02/${repo}/blob/main/${path}`,
})
/** The meter-reading engines are published under a second account. */
const lr = (repo: string, path: string): Source => ({
  name: repo,
  path,
  url: `https://github.com/lourdu-raju/${repo}/blob/main/${path}`,
})
/** A test count read from the log of one CI run. */
const run = (repo: string, id: number, job: string): Source => ({
  name: `${repo} CI`,
  path: job,
  url: `https://github.com/Lourdhu02/${repo}/actions/runs/${id}`,
})
const resume: Source = {
  name: 'résumé',
  path: 'LourdhuRaju_Resume.pdf',
  url: '/LourdhuRaju_Resume.pdf',
}
const pypi: Source = { name: 'PyPI', path: 'lannotex', url: 'https://pypi.org/project/lannotex/' }

export const METRICS = {
  meterOcr: {
    p50: {
      before: 1386,
      value: 60,
      unit: 'ms',
      label: 'End-to-end p50, GPU path vs serverless',
      context:
        'The same 1,000 meter photos sent through the production router at 14 req/s, timed at the client.',
      source: triton('westbengal/ec2/router-lambda/TEST_RESULTS.md'),
    },
    throughput: {
      before: 19,
      value: 321,
      unit: 'img/s',
      label: 'Single-image throughput',
      context:
        'At 16 concurrent requests on the GB10 dev box, after moving the last classifier from ONNX Runtime to TensorRT.',
      source: triton('CHANGELOG.md'),
    },
    p50AtLoad: {
      before: 873,
      value: 47,
      unit: 'ms',
      label: 'Single-image p50 at 16 concurrent',
      context: 'Same run as the throughput figure.',
      source: triton('CHANGELOG.md'),
    },
    classifierCompute: {
      before: 309.5,
      value: 3.3,
      unit: 'ms',
      decimals: 1,
      label: 'Meter-classifier compute',
      context:
        'ONNX Runtime to TensorRT FP16, after patching a UINT8 Transpose that TensorRT rejects.',
      source: triton('CHANGELOG.md'),
    },
    sustainedL4: {
      value: 181,
      unit: 'img/s',
      label: 'Sustained throughput on one NVIDIA L4',
      context: 'g6.2xlarge under a paced load test; the ceiling is the host CPU, not the GPU.',
      source: triton('westbengal/ec2/router-lambda/README.md'),
    },
    productionPeak: {
      value: 14.4,
      unit: 'req/s',
      decimals: 1,
      label: 'Production peak',
      context: 'Busiest five minutes on the busiest day, 22 Aug 2026 (CloudWatch).',
      source: triton('eval/scripts/peak_test.py'),
    },
    busiestDay: {
      value: 330707,
      unit: 'requests',
      label: 'Requests on the busiest day',
      context: 'West Bengal production, 22 Aug 2026 (CloudWatch).',
      source: triton('eval/scripts/peak_test.py'),
    },
    weeklyRequests: {
      value: 121181,
      unit: 'requests',
      label: 'Requests a week, zero 4xx and zero 5xx',
      context: 'CloudWatch, the seven days to 17 Sep 2026.',
      source: triton('westbengal/ec2/router-lambda/README.md'),
    },
    readingAccuracy: {
      value: 83.4,
      unit: '%',
      decimals: 1,
      label: 'Reading accuracy, West Bengal',
      context:
        '2,950 labelled photos from the fixed 3,965-image test set. Every release must reproduce it before it ships.',
      source: triton('README.md'),
    },
    invalidDetection: {
      value: 99.8,
      unit: '%',
      decimals: 1,
      label: 'Unreadable photos caught',
      context:
        '1,015 blurred, blank or non-meter photos from the same test set, answered "NA" instead of a wrong number.',
      source: triton('README.md'),
    },
    biharAccuracy: {
      value: 90.5,
      unit: '%',
      decimals: 1,
      label: 'Reading accuracy, Bihar',
      context: '95 labelled photos through all six routes on a T4, measured on the box.',
      source: triton('bihar/ec2/version-1/README.md'),
    },
    biharP50: {
      value: 79,
      unit: 'ms',
      label: 'Bihar p50 on a T4',
      context: 'Five-field routes, 600 requests, no errors.',
      source: triton('README.md'),
    },
    engines: {
      value: 11,
      unit: '',
      label: 'TensorRT FP16 engines',
      context: 'Nine for West Bengal; Bihar adds a parameter classifier and a spoof check.',
      source: triton('README.md'),
    },
    rolloutRequests: {
      value: 8000,
      unit: 'requests',
      label: 'Shadow and canary rollout, 0 errors',
      context:
        'Eight stages of 1,000 requests, from shadow 10% to canary 100%, with zero errors and zero fallbacks.',
      source: triton('westbengal/ec2/router-lambda/TEST_RESULTS.md'),
    },
    canaryGap: {
      before: 88.1,
      value: 83.6,
      unit: '%',
      decimals: 1,
      label: 'Serverless vs GPU path accuracy in canary',
      context:
        '800 labelled photos. The ladder caught the gap, mostly analog dials, and held rollout until it was understood.',
      source: triton('westbengal/ec2/router-lambda/TEST_RESULTS.md'),
    },
    regressionTests: {
      value: 211,
      unit: 'tests',
      label: 'API and router regression tests',
      context: 'Run on every change.',
      source: triton('README.md'),
    },
    archiveDrops: {
      value: 475,
      unit: 'objects',
      label: 'S3 objects lost to fire-and-forget archiving',
      context:
        'In a 1,000-image burst test on version 1. Version 2 spools failures to disk and replays them.',
      source: triton('westbengal/ec2/version-2/README.md'),
    },
  },
  achilles: {
    labs: {
      value: 18,
      unit: 'labs',
      label: 'Test-driven labs',
      context:
        'Autograd to mixture of experts, each with a handout, an exercise and a reference solution.',
      source: gh('achilles', 'README.md'),
    },
    tests: {
      value: 231,
      unit: 'tests',
      label: 'Reference tests passing in CI on Linux, Windows and macOS',
      context:
        'pytest against the reference solutions, run of 23 Oct 2026. Windows and macOS skip 7 Triton-kernel tests because Triton is not installed there. The README’s per-lab table lists 229.',
      source: run('achilles', 39962018910, 'labs (windows-latest, Python 3.12)'),
    },
    ciPassed: {
      value: 238,
      unit: 'tests',
      label: 'Reference tests passing in CI on Linux',
      context:
        'Same run. Linux also runs the 7 Triton-kernel tests, in Triton’s CPU interpreter.',
      source: run('achilles', 39962018910, 'labs (ubuntu-latest, Python 3.12)'),
    },
    cheatSheetPages: {
      value: 54,
      unit: 'pages',
      label: 'Cheat sheets, set in LaTeX',
      context: 'LLM and GenAI, 24 pages; vision, 25 pages; the life of a token, 5 pages.',
      source: gh('achilles', 'cheatsheet/README.md'),
    },
  },
  lannotex: {
    tests: {
      value: 309,
      unit: 'tests',
      label: 'Tests passing in CI',
      context:
        'In each of the 12 test jobs: Ubuntu, Windows and macOS with Python 3.11 to 3.14 (main, run of 22 Dec 2026).',
      source: run('Lannotex', 50976806597, 'test (ubuntu-latest / py3.12)'),
    },
    budget: {
      value: 16,
      unit: 'ms',
      label: 'Edit latency budget, enforced in CI',
      context:
        'A latency gate fails the build if an edit ever exceeds it. An edit on a 200-shape image takes 0.2 ms.',
      source: gh('Lannotex', 'README.md'),
    },
    validate: {
      before: 4833.5,
      value: 0.115,
      unit: 'ms',
      decimals: 3,
      label: 'Validate the document, p50',
      context:
        '200 shapes, about 55,000 vertices, on a Ryzen 9 8940HX, 24 Oct 2026. Self-intersection now sweeps the x axis instead of testing every pair.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    move: {
      before: 108.1,
      value: 0.192,
      unit: 'ms',
      decimals: 3,
      label: 'Move a shape, p50',
      context: 'Same benchmark. Validation and JSON are memoized per shape, so an edit costs the shape you touched.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    undo: {
      before: 30.5,
      value: 0.033,
      unit: 'ms',
      decimals: 3,
      label: 'Undo, p50',
      context: 'Same benchmark. Undo stores a delta instead of a copy of the whole document.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    save: {
      before: 4986,
      value: 13.8,
      unit: 'ms',
      decimals: 1,
      label: 'Save annotations, p50',
      context: 'Same benchmark.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    reopen: {
      value: 98,
      unit: 'ms',
      label: 'Reopening a 900-megapixel TIFF',
      context:
        'Once its tile pyramid exists. The first-ever open still decodes the whole image: 2.8 s and about 7.5 GB, which the document says is not met yet.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    memory: {
      value: 196,
      unit: 'MB',
      label: 'Memory while viewing a 900-megapixel image',
      context: 'The canvas draws only the tiles the window touches. Decoding the image whole would need 2.7 GB.',
      source: gh('Lannotex', 'docs/PERFORMANCE.md'),
    },
    releases: {
      value: 6,
      unit: 'releases',
      label: 'Releases on PyPI',
      context: '0.1.0 to 1.0.0, each with Windows, macOS and Linux builds on GitHub.',
      source: pypi,
    },
    downloads: {
      value: 881,
      unit: 'downloads',
      label: 'PyPI downloads since the first release, without mirrors',
      context: 'Daily counts from pypistats summed from 14 Oct 2026, the day 0.1.0 was published, to 21 Dec 2026.',
      source: {
        name: 'pypistats',
        path: 'packages/lannotex/overall?mirrors=false',
        url: 'https://pypistats.org/api/packages/lannotex/overall?mirrors=false',
      },
    },
  },
  svtr: {
    analogExact: {
      value: 86,
      unit: '%',
      decimals: 1,
      label: 'Exact readings, analog meters',
      context: '4,268 held-out rolling-drum meters, read by the released small model.',
      source: lr('svtrv2-analog', 'README.md'),
    },
    analogTolerant: {
      value: 90.8,
      unit: '%',
      decimals: 1,
      label: 'Tolerant readings, analog meters',
      context:
        'Same 4,268 meters. A last drum caught between two positions counts as read, the way a meter reader scores it.',
      source: lr('svtrv2-analog', 'README.md'),
    },
    analogLatency: {
      value: 2.24,
      unit: 'ms',
      decimals: 2,
      label: 'One analog reading on the training GPU',
      context: 'Released small model in bf16; 94 ms for a batch of 64.',
      source: lr('svtrv2-analog', 'README.md'),
    },
    calibration: {
      value: 0.107,
      unit: 'ECE',
      decimals: 3,
      label: 'Expected calibration error, analog test split',
      context:
        'Confidence is not calibrated, so the tool reports the threshold that reaches a target accuracy and flags readings below it for a person.',
      source: lr('svtrv2-analog', 'README.md'),
    },
    nanoGpu: {
      value: 2.1,
      unit: 'ms',
      decimals: 1,
      label: 'SVTRv3 nano, one image on an NVIDIA GB10',
      context: '3.1M inference parameters, batch 1, averaged over the three canvases; 38 ms on the box’s Arm CPU.',
      source: lr('svtrv3', 'README.md'),
    },
    xlargeGpu: {
      value: 7.8,
      unit: 'ms',
      decimals: 1,
      label: 'SVTRv3 xlarge, one image on an NVIDIA GB10',
      context: '55.1M inference parameters, the same measurement; 247 ms on the Arm CPU.',
      source: lr('svtrv3', 'README.md'),
    },
    views: {
      value: 9,
      unit: 'views',
      label: 'Views of each crop in SVTRv3',
      context:
        'Brightness plus eight nonlinear views such as glare removal and an ink map, each countering one failure, blended by a small gate.',
      source: lr('svtrv3', 'README.md'),
    },
    canvases: {
      value: 3,
      unit: 'canvases',
      label: 'Canvas widths per model',
      context: '96×240, 96×304 and 96×408, chosen by aspect ratio. One set of weights accepts all three.',
      source: lr('svtrv2', 'README.md'),
    },
    v2Tests: {
      value: 56,
      unit: 'tests',
      label: 'SVTRv2 tests passing',
      context: 'Synthetic images on CPU, as the badge in the README records.',
      source: lr('svtrv2', 'README.md'),
    },
  },
  ard: {
    tests: {
      value: 49,
      unit: 'tests',
      label: 'Tests passing, 17 of them for ARD',
      context:
        'Routing and distillation ship behind flags, including an end-to-end CPU fit with both on.',
      source: { name: 'svtrv2-ard', path: 'agents/status.md' },
    },
  },
  echome: {
    scenarios: {
      value: 12,
      unit: 'scenarios',
      label: 'Scripted multi-session memory scenarios',
      context:
        'A fact is planted in one session and probed 2 to 52 turns later. The harness is in the repository; its results are not recorded there yet.',
      source: gh('echome', 'tests/eval/scenarios.py'),
    },
    horizon: {
      value: 52,
      unit: 'turns',
      label: 'Longest recall horizon in the scenarios',
      context: 'The gap between the planted fact and the probe.',
      source: gh('echome', 'tests/eval/scenarios.py'),
    },
  },
  finSentinel: {
    corpus: {
      value: 1000,
      unit: 'documents',
      label: 'Synthetic finance corpus',
      context:
        'Invoices, salary slips, bank statements, GST returns, purchase orders, credit and debit notes across 10 layouts.',
      source: gh('fin-sentinal.ai', 'test-data/sugar_dataset/manifest.csv'),
    },
    indexed: {
      value: 790,
      unit: 'documents',
      label: 'Documents indexed in the baseline run',
      context: 'Of 819 attempted; 29 parse failures are listed in the report, and the run exits non-zero on purpose.',
      source: gh('fin-sentinal.ai', 'evals/reports/BASELINE.md'),
    },
    recall: {
      value: 1,
      unit: 'recall@5',
      decimals: 3,
      label: 'Document recall at five, 66 queries',
      context:
        'Keyword retrieval over the synthetic corpus, 1 Nov 2026. The queries hold exact identifiers, and all 66 query labels are still machine-generated drafts, so the report calls this a provisional baseline, not a general RAG result.',
      source: gh('fin-sentinal.ai', 'evals/reports/BASELINE.md'),
    },
    mrr: {
      value: 0.965,
      unit: 'MRR@5',
      decimals: 3,
      label: 'Mean reciprocal rank at five, 66 queries',
      context: 'Same run, with machine-drafted query labels.',
      source: gh('fin-sentinal.ai', 'evals/reports/BASELINE.md'),
    },
    retrieval: {
      value: 10.7,
      unit: 'ms',
      decimals: 1,
      label: 'Retrieval p50 across the 66 queries',
      context: 'Retrieval only, no model; p95 was 13.4 ms.',
      source: gh('fin-sentinal.ai', 'evals/reports/BASELINE.md'),
    },
    tests: {
      value: 70,
      unit: 'tests',
      label: 'Tests passing',
      context: 'Windows, Python 3.11, including real Chroma reads and writes.',
      source: gh('fin-sentinal.ai', 'docs/OPERATIONS.md'),
    },
  },
} as const satisfies Record<string, Record<string, Metric>>

/** SVTRv3's six sizes: the same network at different widths and depths. */
export const SVTRV3_SIZES = {
  source: lr('svtrv3', 'README.md'),
  context:
    'Forward pass at batch 1, averaged over the three canvases, on an NVIDIA GB10 with mixed precision and on its 20-core Arm CPU in fp32.',
  rows: [
    { name: 'nano', params: '3.1M', gpuMs: 2.1, cpuMs: 38 },
    { name: 'small', params: '6.4M', gpuMs: 3.0, cpuMs: 68 },
    { name: 'base', params: '13.7M', gpuMs: 3.4, cpuMs: 96 },
    { name: 'medium', params: '21.7M', gpuMs: 4.4, cpuMs: 139 },
    { name: 'large', params: '34.1M', gpuMs: 6.0, cpuMs: 183 },
    { name: 'xlarge', params: '55.1M', gpuMs: 7.8, cpuMs: 247 },
  ],
} as const

export type Tool = {
  repo: string
  command: string
  line: string
  /** What the README says is still missing, in its own words. */
  status: string
  tests: number
  source: Source
}

/** Five pre-release tools, built as one family in December 2026. None has a measured result yet. */
export const TOOLS: Tool[] = [
  {
    repo: 'vision-inference-regression',
    command: 'vir',
    line: 'Tells you whether a detector’s boxes, scores and latency changed when it moved to another inference backend.',
    status: 'Discovery, with a prototype. Tested only on synthetic outputs, not yet on a real model or GPU.',
    tests: 175,
    source: run('vision-inference-regression', 50575449928, 'tests'),
  },
  {
    repo: 'llm-quantization-quality',
    command: 'quantkld',
    line: 'Measures how far a quantised LLM’s token probabilities drift from a full-precision fingerprint.',
    status: 'Code implemented, not yet validated against real servers. No fingerprint or result is published.',
    tests: 223,
    source: run('llm-quantization-quality', 50575445545, 'tests'),
  },
  {
    repo: 'image-tools-for-coding-agents',
    command: 'peekpx',
    line: 'Lets a coding agent crop, tile, diff and inspect screenshots at native resolution and get JSON back.',
    status: 'Implemented, not yet tested with real screenshots. Not on PyPI.',
    tests: 301,
    source: run('image-tools-for-coding-agents', 50575441178, 'tests'),
  },
  {
    repo: 'local-coding-agent-diagnostics',
    command: 'local-agent-doctor',
    line: 'Runs coding agents against a self-hosted model on 20 small tasks and names the failure and the server setting behind it.',
    status: 'Implemented, not yet run against real tools or servers. No result in the repository is a measurement.',
    tests: 261,
    source: run('local-coding-agent-diagnostics', 50575436299, 'tests'),
  },
  {
    repo: 'vlm-object-detection-benchmark',
    command: 'boxbench',
    line: 'Scores vision-language models as detectors on your own COCO or YOLO data, with each model’s box convention handled.',
    status: 'Version 0.1 on synthetic data only. Every built-in box profile is marked unverified.',
    tests: 252,
    source: run('vlm-object-detection-benchmark', 50575430967, 'tests'),
  },
]

/** Work merged into projects I do not own. */
export const CONTRIBUTIONS = [
  {
    project: 'Roboflow supervision',
    title: 'Turn the PolygonZone docstring example into a runnable doctest',
    url: 'https://github.com/roboflow/supervision/pull/2264',
    merged: '2026-06-02',
    change: '+13 −18 in one file, reviewed and merged by a maintainer.',
  },
] as const

/** Work by someone else merged into a project of mine: Lannotex's first outside contribution. */
export const RECEIVED = [
  {
    project: 'Lannotex',
    author: 'Anakintano',
    title: 'Add headless validation with optional strict warnings: lannotex validate --strict',
    url: 'https://github.com/Lourdhu02/Lannotex/pull/31',
    merged: '2026-12-22',
    change: '+162 −11 in six files, with tests; the first pull request to Lannotex from outside.',
  },
] as const

export type Course = {
  slug: string
  title: string
  line: string
  facts: { value: string; label: string; source: Source }[]
  /** Said plainly where a course is a plan rather than finished work. */
  caveat?: string
  /** Unfinished: listed under "In progress" on /work instead of as a full entry. */
  inProgress?: boolean
  href: string
}

/** Courses and study systems I wrote, as they stand. */
export const COURSES: Course[] = [
  {
    slug: 'machine-learning-advanced',
    title: 'Machine Learning, From Scratch',
    line: 'Sixteen modules and four labs. Each derives the maths, plots the diagram and implements the algorithm in NumPy.',
    facts: [
      { value: '46', label: 'diagrams, each regenerated by CI from its own script', source: gh('machine-learning-advanced', '.github/workflows/ci.yml') },
      { value: '6.4e-8', label: 'largest difference between the NumPy attention and PyTorch over 100 random batches', source: gh('machine-learning-advanced', 'course/lab-D-attention-from-scratch/README.md') },
    ],
    href: 'https://github.com/Lourdhu02/machine-learning-advanced',
  },
  {
    slug: 'systems-design',
    title: 'Designing ML and AI Systems',
    line: 'A production-architect course: data platforms, feature stores, training, serving, RAG, search, monitoring and cost, with dated sources for every claim.',
    facts: [
      { value: '16', label: 'modules, each with a cheat sheet, exercises and pitfalls', source: gh('systems-design', 'README.md') },
      { value: '5', label: 'calculators: latency budget, GPU cost, recall versus cost, RAG cost, recommender cost', source: gh('systems-design', 'README.md') },
    ],
    href: 'https://github.com/Lourdhu02/systems-design',
  },
  {
    slug: 'tony-stark',
    title: 'Tony Stark',
    line: 'A two-year self-enhancement lab from silicon to robots in thirteen Marks, each with numeric exit criteria and tests written before the code.',
    facts: [
      { value: '266', label: 'annotated references, checked for freshness in CI', source: gh('tony-stark', 'README.md') },
      { value: '0 of 79', label: 'systems built so far. The tests and the plan exist; the code does not yet', source: gh('tony-stark', 'README.md') },
    ],
    caveat: 'A designed curriculum with its test harnesses in place, not finished systems.',
    inProgress: true,
    href: 'https://github.com/Lourdhu02/tony-stark',
  },
  {
    slug: 'kaggle-notebooks',
    title: 'Kaggle notebooks',
    line: 'A 150-notebook challenge across computer vision, classical ML, deep learning, NLP and EDA, published when ready.',
    facts: [
      { value: '17 of 150', label: 'published, as of 16 Mar 2026', source: gh('kaggle-notebooks', 'PROGRESS.md') },
      { value: '0.980', label: 'test accuracy with ReLU against 0.978 with GELU, in the one notebook with recorded outputs', source: gh('kaggle-notebooks', 'deep-learning-gpu/easy/published/activation-functions-comparison-relu-gelu.ipynb') },
    ],
    inProgress: true,
    href: 'https://github.com/Lourdhu02/kaggle-notebooks',
  },
]

/** The company of a role in TRUTH.career, the key a skill uses to name where it was used at work. */
export type Company = 'Sujanix Private Limited' | 'spacedrift' | 'BrainOvision Solutions'

export type Skill = {
  name: string
  /**
   * Slugs from content/projects.ts whose Stack fact, page text, write-up or
   * résumé line names this skill. Omitted when no project does.
   */
  projects?: string[]
  /** Roles in TRUTH.career whose résumé lines name this skill. */
  roles?: Company[]
  /** A short qualification shown under the uses, e.g. which part a project used. */
  note?: string
  /** Where each use is evidenced. For maintainers; not shown on the page. */
  evidence: string
}

export type SkillGroup = {
  label: string
  skills: Skill[]
  /** Where the group is listed. Not shown on the page. */
  evidence: string
}

/**
 * What I work with, as the résumé lists it and the projects use it. No levels
 * and no ratings: a tool is here only because a line of evidence names it, and
 * a project or role is attached to it only where that project's Stack fact,
 * page text or write-up, or the résumé line for that role, names it. A skill
 * with neither is shown as listed on the résumé only.
 */
export const SKILLS: SkillGroup[] = [
  {
    label: 'Languages',
    evidence: 'Résumé, Technical Skills: Languages.',
    skills: [
      {
        name: 'Python',
        projects: ['meter-ocr', 'lannotex', 'svtr', 'achilles', 'finsentinel', 'echome'],
        evidence:
          'Stack facts of Meter OCR, Lannotex, Achilles and FinSentinelAI; Stack lines of the svtrv2-ard (SVTR engines) and echome write-ups. Meter OCR: its page names a Flask gateway, the tensorrt-uint8-transpose write-up names build/patch_classifier_onnx.py and METRICS cite eval/scripts/peak_test.py. GitHub languages on 22 Dec 2026: Python is the main language of Lannotex, svtrv2, achilles, fin-sentinal.ai and echome.',
      },
      { name: 'SQL', evidence: 'Résumé, Technical Skills only.' },
      { name: 'C++', evidence: 'Résumé, Technical Skills only.' },
      { name: 'Bash', evidence: 'Résumé, Technical Skills only.' },
    ],
  },
  {
    label: 'Computer vision and modelling',
    evidence: 'Résumé, Technical Skills: Modeling. CTC from the SVTR engines’ Stack fact.',
    skills: [
      {
        name: 'PyTorch',
        projects: ['svtr', 'achilles'],
        roles: ['Sujanix Private Limited'],
        evidence:
          'SVTR engines and Achilles Stack facts; Sujanix résumé line “check PyTorch→ONNX parity”.',
      },
      { name: 'Hugging Face', evidence: 'Résumé, Technical Skills only.' },
      {
        name: 'YOLO (OBB)',
        projects: ['meter-ocr'],
        roles: ['Sujanix Private Limited'],
        evidence: 'Meter OCR Stack fact “YOLO26-OBB”; Sujanix résumé line “YOLO26n-OBB dial detection”.',
      },
      {
        name: 'SVTRv2 with CTC',
        projects: ['meter-ocr', 'svtr'],
        roles: ['Sujanix Private Limited'],
        evidence:
          'Meter OCR Stack fact “SVTRv2”; SVTR engines Stack fact “CTC” and text “SVTRv2 for seven-segment displays”; Sujanix résumé line “SVTRv2 + CTC recognition”.',
      },
      {
        name: 'MobileViTv2',
        projects: ['meter-ocr'],
        roles: ['Sujanix Private Limited'],
        evidence: 'Meter OCR Stack fact; Sujanix résumé line “MobileViTv2 classifiers”.',
      },
      { name: 'OpenCV', evidence: 'Résumé, Technical Skills only.' },
      { name: 'scikit-learn', evidence: 'Résumé, Technical Skills only.' },
      { name: 'XGBoost', evidence: 'Résumé, Technical Skills only.' },
      {
        name: 'NumPy',
        projects: ['lannotex', 'achilles'],
        evidence: 'Lannotex and Achilles Stack facts.',
      },
      { name: 'Pandas', evidence: 'Résumé, Technical Skills only.' },
    ],
  },
  {
    label: 'Inference and serving',
    evidence:
      'Résumé, Technical Skills: Inference & Optimization. CUDA from the SVTR engines’ Stack fact; Triton kernels from Achilles (résumé and Stack fact).',
    skills: [
      {
        name: 'TensorRT FP16',
        projects: ['meter-ocr'],
        roles: ['Sujanix Private Limited'],
        evidence: 'Meter OCR Stack fact; Sujanix résumé line “9 TensorRT FP16 engines”.',
      },
      {
        name: 'Triton Inference Server',
        projects: ['meter-ocr'],
        roles: ['Sujanix Private Limited'],
        evidence: 'Meter OCR Stack fact “Triton”; Sujanix résumé line “GPU serving path on Triton”.',
      },
      {
        name: 'ONNX Runtime',
        projects: ['meter-ocr', 'svtr'],
        roles: ['Sujanix Private Limited'],
        evidence:
          'Meter OCR page text (the classifier moved from ONNX Runtime to TensorRT); SVTR engines Stack fact; Sujanix résumé line “Moved the meter classifier from ONNX Runtime to TensorRT”.',
      },
      {
        name: 'torch.compile',
        roles: ['Sujanix Private Limited'],
        evidence: 'Sujanix résumé line “fused SDPA and static torch.compile”.',
      },
      {
        name: 'CUDA',
        projects: ['svtr'],
        evidence: 'SVTR engines Stack fact.',
      },
      {
        name: 'Triton kernels',
        projects: ['achilles'],
        evidence: 'Achilles Stack fact “Triton” and text “FlashAttention in Triton”.',
      },
      {
        name: 'Load testing and p50/p95/p99 benchmarks',
        projects: ['meter-ocr'],
        roles: ['Sujanix Private Limited'],
        evidence:
          'Meter OCR page (sustained throughput “under a paced load test”, p50 figures); Sujanix résumé line “load-tested with 67,719 requests … at p95”.',
      },
    ],
  },
  {
    label: 'LLMs, retrieval and agents',
    evidence:
      'Résumé, Technical Skills: GenAI & Backend. BM25 from FinSentinelAI; LoRA, DPO, GRPO from the Achilles labs; Whisper and XTTSv2 from ECHOME (résumé and Stack fact).',
    skills: [
      { name: 'LangGraph', projects: ['echome'], evidence: 'ECHOME Stack fact and résumé line.' },
      {
        name: 'Ollama',
        projects: ['echome', 'finsentinel'],
        evidence: 'ECHOME and FinSentinelAI Stack facts.',
      },
      {
        name: 'RAG with hybrid BM25 and dense retrieval',
        projects: ['finsentinel'],
        evidence: 'FinSentinelAI résumé line “hybrid BM25 + dense retrieval”; page text on local RAG.',
      },
      { name: 'Qdrant', projects: ['echome'], evidence: 'ECHOME Stack fact.' },
      { name: 'ChromaDB', projects: ['finsentinel'], evidence: 'FinSentinelAI Stack fact.' },
      {
        name: 'Cross-encoder reranking',
        projects: ['finsentinel'],
        evidence: 'FinSentinelAI page text “A cross-encoder rescores the candidates”.',
      },
      {
        name: 'sentence-transformers',
        projects: ['finsentinel'],
        evidence: 'FinSentinelAI Stack fact “SentenceTransformers”.',
      },
      {
        name: 'LoRA, DPO and GRPO',
        projects: ['achilles'],
        evidence: 'Achilles page text (“DPO, GRPO”) and Runs-on fact (“LoRA and DPO”); résumé line.',
      },
      {
        name: 'Whisper and XTTSv2',
        projects: ['echome'],
        evidence: 'ECHOME Stack fact.',
      },
    ],
  },
  {
    label: 'MLOps and cloud',
    evidence: 'Résumé, Technical Skills: MLOps & Cloud.',
    skills: [
      {
        name: 'DVC',
        roles: ['Sujanix Private Limited'],
        evidence: 'Sujanix résumé line “releases now pin git SHA and DVC revision”.',
      },
      {
        name: 'GitHub Actions',
        projects: ['lannotex', 'achilles'],
        evidence:
          'The CI runs METRICS.lannotex.tests and METRICS.achilles.ciPassed cite are GitHub Actions runs.',
      },
      {
        name: 'pytest',
        projects: ['svtr', 'achilles'],
        evidence: 'Stack line of the svtrv2-ard write-up (SVTR engines); Achilles résumé line “PyTorch, Triton, NumPy, pytest”.',
      },
      { name: 'Docker', projects: ['echome'], evidence: 'Stack line of the echome write-up.' },
      { name: 'Kubernetes', evidence: 'Résumé, Technical Skills only.' },
      { name: 'Helm', evidence: 'Résumé, Technical Skills only.' },
      {
        name: 'AWS: EC2, Lambda, S3, DynamoDB, CloudWatch',
        projects: ['meter-ocr'],
        note: 'Meter OCR’s stack names AWS as a whole; the services are as the résumé lists them.',
        evidence:
          'Meter OCR Stack fact “AWS”; meter OCR page and METRICS sources name S3, CloudWatch, the router Lambda (westbengal/ec2/router-lambda) and an EC2 g6.2xlarge. DynamoDB appears only in the résumé’s Technical Skills.',
      },
    ],
  },
  {
    label: 'Applications',
    evidence:
      'Résumé, Technical Skills: GenAI & Backend (FastAPI, React). SQLite FTS5 from FinSentinelAI’s Stack fact; PySide6 and SQLite from Lannotex’s Stack fact.',
    skills: [
      {
        name: 'FastAPI',
        projects: ['echome', 'finsentinel'],
        evidence: 'ECHOME and FinSentinelAI Stack facts.',
      },
      { name: 'React', projects: ['finsentinel'], evidence: 'FinSentinelAI Stack fact “React 19”.' },
      {
        name: 'SQLite',
        projects: ['lannotex', 'finsentinel'],
        note: 'With FTS5 full-text search in FinSentinelAI.',
        evidence: 'Lannotex Stack fact “SQLite”; FinSentinelAI Stack fact “SQLite FTS5”.',
      },
      { name: 'PySide6', projects: ['lannotex'], evidence: 'Lannotex Stack fact.' },
    ],
  },
]

const PREPRINT_URL = 'https://philarchive.org/rec/BANNFS'

/** spacedrift, as the résumé records it. */
const STUDIO = {
  name: 'spacedrift',
  team: 5,
  clients: 36,
  repeatClients: 6,
  revenueLakh: 12,
  source: resume,
}

export const PREPRINT_PAGES: Metric = {
  value: 23,
  unit: 'pp',
  label: 'Preprint length',
  context: 'No Final Save, published on PhilArchive.',
  source: {
    name: 'PhilArchive',
    path: 'BANNFS',
    url: PREPRINT_URL,
  },
}

export const TRUTH = {
  identity: {
    name: 'Lourdu Raju',
    siteUrl: 'https://lourdu.netlify.app',
    role: 'Machine Learning Engineer',
    focus: 'Production Computer Vision · GPU Inference · Applied GenAI',
    company: 'Sujanix',
    location: 'Bengaluru, India',
    email: 'b.lourdhuraju1234@gmail.com',
    /** Meta description. */
    pitch:
      'Machine learning engineer in Bengaluru. I build and serve production OCR for two state electricity utilities on TensorRT and Triton, and every number on this site links to where it was measured.',
    /** The one line under the name on the homepage. */
    line: 'I build and run the OCR that reads electricity meters for two state utilities at Sujanix. I also run spacedrift, a small ML studio in Bengaluru.',
    /** Contact section. */
    availability:
      'I’m open to collaborations on OCR, inference and agents, studio projects through spacedrift, and talks or guest posts.',
    links: {
      github: 'https://github.com/Lourdhu02',
      linkedin: 'https://linkedin.com/in/lourdhu',
      kaggle: 'https://kaggle.com/blourdhuraju',
      huggingface: 'https://huggingface.co/lourdhu02',
      x: 'https://x.com/_lourdhu',
      instagram: 'https://www.instagram.com/lourdu_02/',
      studio: 'https://spacedrift.in',
      preprint: PREPRINT_URL,
      achilles: 'https://github.com/Lourdhu02/achilles',
      echome: 'https://github.com/Lourdhu02/echome',
      lannotex: 'https://github.com/Lourdhu02/Lannotex',
      lannotexDocs: 'https://lourdhu02.github.io/Lannotex/',
      lannotexPypi: 'https://pypi.org/project/lannotex/',
      githubEngines: 'https://github.com/lourdu-raju',
      svtrv2: 'https://github.com/lourdu-raju/svtrv2',
      svtrv3: 'https://github.com/lourdu-raju/svtrv3',
      svtrv2Analog: 'https://github.com/lourdu-raju/svtrv2-analog',
      finSentinel: 'https://github.com/Lourdhu02/fin-sentinal.ai',
      resume: '/LourdhuRaju_Resume.pdf',
    },
  },
  studio: STUDIO,
  career: [
    {
      role: 'Machine Learning Engineer',
      company: 'Sujanix Private Limited',
      location: 'Bengaluru, India',
      period: 'Jan 2026 – Present',
      description:
        `Own the meter-reading OCR platform for two state electricity utilities: ${METRICS.meterOcr.engines.value} TensorRT FP16 engines behind Triton, a hash-bucketed router with serverless fallback, and the benchmarks that gate every release.`,
    },
    {
      role: 'Founder',
      company: 'spacedrift',
      location: 'Bengaluru, India',
      period: 'Aug 2024 – Present',
      description:
        `Run a ${STUDIO.team}-person ML and AI studio: ${STUDIO.clients} clients (${STUDIO.repeatClients} repeat) and INR ${STUDIO.revenueLakh} lakh revenue from fixed-scope work in reproducible research ops and document AI.`,
    },
    {
      role: 'Data Science Intern',
      company: 'BrainOvision Solutions',
      location: 'Hyderabad, India',
      period: 'Feb 2024 – Apr 2024',
      description:
        'Built sales-forecasting models with gradient-boosted ensembles and structured feature engineering.',
    },
  ],
  publications: [
    {
      title: 'No Final Save: Identity, Consciousness, and the Machine That Never Shuts Down',
      venue: 'Preprint, PhilArchive',
      year: '2026',
      url: PREPRINT_URL,
      description: `A ${PREPRINT_PAGES.value}-page framework for persistent AI agents: a causal-continuity criterion for identity, a proof that terminal and instrumental self-preservation cannot be told apart from behaviour alone, and a developmental safety model.`,
    },
    {
      title: 'Achilles: Core AI from First Principles',
      venue: 'Open-source curriculum',
      year: '2025–2026',
      url: 'https://github.com/Lourdhu02/achilles',
      description: `${METRICS.achilles.labs.value} test-driven labs from autograd to FlashAttention in Triton, DPO, GRPO, quantization and mixture of experts, with ${METRICS.achilles.tests.value} reference tests passing in CI on three operating systems.`,
    },
  ],
  certifications: [
    {
      title: 'Kaggle Notebooks Expert',
      issuer: 'Kaggle',
      date: 'Notebooks tier',
    },
    {
      title: 'Machine Learning Specialization',
      issuer: 'DeepLearning.AI & Stanford University',
      date: 'Supervised, unsupervised and advanced learning',
    },
    {
      title: 'NPTEL Data Science',
      issuer: 'IIT Madras',
      date: 'Data science and applied algorithms',
    },
  ],
  education: {
    institution: 'Andhra Loyola Institute of Engineering and Technology',
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    graduation: 'May 2024',
    location: 'Vijayawada, India',
  },
}

/** 330707 → "330,707"; respects `decimals`. */
export function fmt(n: number, decimals = 0): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/** "60 ms", "99.8%", "321 img/s". */
export function show(m: Metric, which: 'value' | 'before' = 'value'): string {
  const n = which === 'before' ? m.before : m.value
  if (n === undefined) throw new Error(`${m.label} has no baseline`)
  const unit = m.unit === '%' ? '%' : m.unit ? ` ${m.unit}` : ''
  return `${fmt(n, m.decimals)}${unit}`
}

/** Improvement factor, e.g. 1386 → 60 ms is 23. Lower-is-better units invert. */
export function factor(m: Metric): number {
  if (m.before === undefined) throw new Error(`${m.label} has no baseline`)
  const lowerIsBetter = m.unit === 'ms'
  return lowerIsBetter ? m.before / m.value : m.value / m.before
}

/** Headroom of the L4 over production's busiest five minutes. */
export const headroom = METRICS.meterOcr.sustainedL4.value / METRICS.meterOcr.productionPeak.value

/** Last verified public API snapshot, 22 December 2026. */
export const SOCIAL_FALLBACK = { repos: 27, followers: 16, models: 0, downloads: 231 }
export const SOCIAL_SOURCES = {
  github: {
    name: 'GitHub API',
    path: 'users/Lourdhu02',
    url: 'https://api.github.com/users/Lourdhu02',
  },
  huggingface: {
    name: 'Hugging Face API',
    path: 'models?author=lourdhu02',
    url: 'https://huggingface.co/api/models?author=lourdhu02',
  },
  pypistats: {
    name: 'pypistats',
    path: 'packages/lannotex/recent',
    url: 'https://pypistats.org/packages/lannotex',
  },
} satisfies Record<string, Source>
