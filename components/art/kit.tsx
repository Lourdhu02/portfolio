import type { CSSProperties, ReactNode } from 'react'

/*
 * The drawing kit the project illustrations share, so a grid of cards reads
 * as one system: the hero's palette, its stroke weights (3 for an outline,
 * 2 for an inner edge), its rounded rects, its uppercase Archivo labels and
 * its geometric tiles, which every illustration stacks down its right edge.
 *
 * Every illustration is drawn in a 640 × 400 box. The subject lives in
 * x 32–528; the tile column sits at x 552–608.
 */

export const INK = 'var(--c-ink)'
export const RED = 'var(--c-red)'
export const BLUE = 'var(--c-blue)'
export const GROUND = 'var(--c-ground)'
export const WHITE = '#ffffff'
/** The hero's display paper, and a lighter sheet. */
export const PAPER = '#e2dfd4'
export const SHEET = '#e6e3d9'

/** The custom properties the entrance reads (art.css). */
export const order = (name: '--i' | '--t', value: number) => ({ [name]: value }) as CSSProperties

// The tile column.
export const TILE = 56
const TILE_X = 552
const TILE_Y = 40
const TILE_GAP = 10

export type Tile = {
  shape: 'quarter' | 'circle' | 'triangle' | 'diamond' | 'half' | 'square-dot'
  fill: string
  /** Quarter turns, in degrees. */
  turn?: number
  /** The dot of a dotted square. */
  dot?: string
}

function Shape({ shape, fill, turn = 0, dot = WHITE }: Tile) {
  const h = TILE / 2
  const rotate = turn ? `rotate(${turn} ${h} ${h})` : undefined
  switch (shape) {
    case 'quarter':
      return <path d={`M0 0 H${TILE} A${TILE} ${TILE} 0 0 1 0 ${TILE} Z`} fill={fill} transform={rotate} />
    case 'circle':
      return <circle cx={h} cy={h} r={h - 3} fill={fill} />
    case 'triangle':
      return <path d={`M0 ${TILE} L${h} 4 L${TILE} ${TILE} Z`} fill={fill} transform={rotate} />
    case 'diamond':
      return <path d={`M${h} 2 L${TILE - 2} ${h} L${h} ${TILE - 2} L2 ${h} Z`} fill={fill} />
    case 'half':
      return <path d={`M0 ${h} A${h} ${h} 0 0 1 ${TILE} ${h} V${TILE} H0 Z`} fill={fill} transform={rotate} />
    case 'square-dot':
      return (
        <>
          <rect width={TILE} height={TILE} rx={10} fill={fill} />
          <circle cx={h} cy={h} r={8} fill={dot} />
        </>
      )
  }
}

/** Five tiles down the right edge, popping in one after another. */
export function Tiles({ tiles }: { tiles: Tile[] }) {
  return (
    <g className="art-tiles" aria-hidden="true">
      {tiles.map((tile, t) => (
        <g
          key={t}
          className="art-tile"
          style={order('--t', t)}
          transform={`translate(${TILE_X} ${TILE_Y + t * (TILE + TILE_GAP)})`}
        >
          <Shape {...tile} />
        </g>
      ))}
    </g>
  )
}

/** A small uppercase label, the hero's `kWh`. */
export function Label({
  x,
  y,
  fill,
  anchor,
  size,
  children,
}: {
  x: number
  y: number
  fill: string
  anchor?: 'start' | 'middle' | 'end'
  size?: number
  children: ReactNode
}) {
  return (
    <text x={x} y={y} fill={fill} textAnchor={anchor} className="art-label" style={size ? { fontSize: size } : undefined}>
      {children}
    </text>
  )
}

/** A straight arrow with a solid head at (x2, y2). */
export function Arrow({
  x1,
  y1,
  x2,
  y2,
  stroke,
  width = 3,
  className = 'art-arrow',
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  stroke: string
  width?: number
  className?: string
}) {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const head = 5 + width * 2
  const length = Math.hypot(x2 - x1, y2 - y1)
  // The shaft stops where the head starts, so the tip stays sharp.
  const end = { x: x2 - ((x2 - x1) / length) * head * 0.8, y: y2 - ((y2 - y1) / length) * head * 0.8 }
  return (
    <g className={className}>
      <line x1={x1} y1={y1} x2={end.x} y2={end.y} stroke={stroke} strokeWidth={width} strokeLinecap="round" />
      <path
        d={`M0 0 L${-head} ${-head * 0.6} L${-head} ${head * 0.6} Z`}
        fill={stroke}
        transform={`translate(${x2} ${y2}) rotate(${angle})`}
      />
    </g>
  )
}

/** A white tick in a disc: a lab's test passing, a budget met. */
export function Tick({ cx, cy, r = 14, disc, mark }: { cx: number; cy: number; r?: number; disc: string; mark: string }) {
  const s = r / 14
  return (
    <g className="art-tick" transform={`translate(${cx} ${cy})`}>
      <circle r={r} fill={disc} />
      <path
        d={`M${-6 * s} ${0.5 * s} L${-1.5 * s} ${5 * s} L${6.5 * s} ${-4.5 * s}`}
        fill="none"
        stroke={mark}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

/**
 * A seven-segment digit made of rounded bars, `on` naming the lit segments
 * (a top, b top right, c bottom right, d bottom, e bottom left, f top left,
 * g middle).
 */
export function SegmentDigit({
  x,
  y,
  width,
  height,
  thick,
  on,
  lit,
  unlit,
}: {
  x: number
  y: number
  width: number
  height: number
  thick: number
  on: string
  lit: string
  unlit: string
}) {
  const half = (height - thick) / 2
  const span = width - thick * 2 - 2
  const tall = half - thick - 2
  const bars: Record<string, [number, number, number, number]> = {
    a: [thick + 1, 0, span, thick],
    g: [thick + 1, half, span, thick],
    d: [thick + 1, half * 2, span, thick],
    f: [0, thick + 1, thick, tall],
    b: [width - thick, thick + 1, thick, tall],
    e: [0, half + thick + 1, thick, tall],
    c: [width - thick, half + thick + 1, thick, tall],
  }
  return (
    <g transform={`translate(${x} ${y})`}>
      {Object.entries(bars).map(([segment, [bx, by, bw, bh]]) => (
        <rect
          key={segment}
          x={bx}
          y={by}
          width={bw}
          height={bh}
          rx={thick / 2}
          fill={on.includes(segment) ? lit : unlit}
        />
      ))}
    </g>
  )
}
