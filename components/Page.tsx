import type { CSSProperties, ReactNode } from 'react'

/** A ruled section: its name left of the text axis, its content on it. */
export function Block({
  title,
  children,
  className = '',
}: {
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section className={`grid block ${className}`}>
      <h2 className="meta">{title}</h2>
      <div className="body">{children}</div>
    </section>
  )
}

type Tone = 'red' | 'blue' | 'ink'

/*
 * The flat shapes the hero's illustration is drawn from, as small tiles:
 * quarter and half circles, a circle, a triangle, a diamond and a dotted
 * square. Each tone gets the colours that read on it, never its own.
 */
const TILE = 60
const GAP = 12
const SHAPES = ['quarter', 'circle', 'diamond', 'triangle', 'square-dot', 'half'] as const
type Shape = (typeof SHAPES)[number]

const INK = 'var(--c-ink)'
const RED = 'var(--c-red)'
const BLUE = 'var(--c-blue)'
const GROUND = 'var(--c-ground)'
const WHITE = '#ffffff'

const FILLS: Record<Tone | 'ground', string[]> = {
  red: [WHITE, INK, GROUND, WHITE, INK, GROUND],
  blue: [RED, WHITE, INK, GROUND, RED, WHITE],
  ink: [RED, GROUND, BLUE, WHITE, RED, BLUE],
  ground: [RED, BLUE, INK, RED, BLUE, INK],
}

function TileShape({ shape, fill, dot }: { shape: Shape; fill: string; dot: string }) {
  const h = TILE / 2
  switch (shape) {
    case 'quarter':
      return <path d={`M0 0 H${TILE} A${TILE} ${TILE} 0 0 1 0 ${TILE} Z`} fill={fill} />
    case 'circle':
      return <circle cx={h} cy={h} r={h - 4} fill={fill} />
    case 'triangle':
      return <path d={`M0 ${TILE} L${h} 4 L${TILE} ${TILE} Z`} fill={fill} />
    case 'diamond':
      return <path d={`M${h} 2 L${TILE - 2} ${h} L${h} ${TILE - 2} L2 ${h} Z`} fill={fill} />
    case 'half':
      return <path d={`M0 ${h} A${h} ${h} 0 0 1 ${TILE} ${h} V${TILE} H0 Z`} fill={fill} transform={`rotate(180 ${h} ${h})`} />
    default:
      return (
        <>
          <rect width={TILE} height={TILE} rx={10} fill={fill} />
          <circle cx={h} cy={h} r={8} fill={dot} />
        </>
      )
  }
}

/**
 * A few geometric tiles, drawn: the accent in the corner of a page head and
 * of some cards. Decoration only, so it is hidden from assistive technology.
 * `start` turns the set, so two drawings on one page do not repeat.
 */
export function Tiles({
  tone = 'ground',
  cols = 3,
  rows = 2,
  start = 0,
  className = '',
}: {
  tone?: Tone | 'ground'
  cols?: number
  rows?: number
  start?: number
  className?: string
}) {
  const width = cols * TILE + (cols - 1) * GAP
  const height = rows * TILE + (rows - 1) * GAP
  const fills = FILLS[tone]
  const dot = tone === 'ground' ? WHITE : tone === 'red' ? RED : tone === 'blue' ? BLUE : INK
  return (
    <svg
      className={`tiles ${className}`.trim()}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      {Array.from({ length: cols * rows }, (_, i) => {
        const shape = SHAPES[(i + start) % SHAPES.length]
        const fill = fills[(i + start) % fills.length]
        return (
          <g
            key={i}
            className="tile"
            style={{ '--t': i } as CSSProperties}
            transform={`translate(${(i % cols) * (TILE + GAP)} ${Math.floor(i / cols) * (TILE + GAP)})`}
          >
            <TileShape shape={shape} fill={fill} dot={dot} />
          </g>
        )
      })}
    </svg>
  )
}

/**
 * The top of every page but the homepage. With a tone, the head is a large
 * rounded card of that colour, inset on the grid, with a few drawn tiles in
 * its corner. Without one (project pages, notes), it is plain type on the page.
 */
export function PageHead({
  meta,
  title,
  lead,
  size = 'page',
  tone,
}: {
  meta: ReactNode
  title: ReactNode
  lead?: ReactNode
  size?: 'page' | 'article'
  /** Sets the head on a card of colour. */
  tone?: Tone
}) {
  const parts = (
    <>
      <div className="meta caption page-meta">{meta}</div>
      <div className={`page-head-title ${size === 'page' ? 'full' : 'body'}`}>{title}</div>
      {lead ? <p className="body lead page-lead">{lead}</p> : null}
    </>
  )
  if (!tone) return <header className="grid page-head">{parts}</header>
  return (
    <header className="grid page-head page-head-card">
      <div className={`card page-head-tile tone-${tone}`}>
        {parts}
        <Tiles tone={tone} className="page-head-tiles" />
      </div>
    </header>
  )
}
