import type { CSSProperties } from 'react'
import { BLANK, decode, framesFor } from '@/lib/ctc'

/*
 * The hero illustration: an electricity meter, drawn. Boxes find the digits
 * on its display, the recognizer's tokens arrive one per time step, the
 * repeats and blanks drop out, and the reading lands. It is a diagram of the
 * decoding rules from lib/ctc, not a logged model output.
 *
 * Every element's resting style is its final state; the sequence is CSS that
 * runs only without a reduced-motion preference (motion.css).
 */

const READING = '4777.1'

// Display geometry, in viewBox units. A digit is 52 wide and the point 22.
const DIGIT = 52
const POINT = 22
const LCD = { x: 64, y: 100, width: 368, height: 124 }

// The tokens, one cell per time step.
const CELL = 34
const STEP = 37
const STRIP = { x: 40, y: 360 }

// The decorative tiles to the right of the meter: a 2 × 4 grid of shapes.
const TILE = 60
const TILES: { shape: string; fill: string; turn?: number }[] = [
  { shape: 'quarter', fill: 'var(--c-red)' },
  { shape: 'circle', fill: '#ffffff' },
  { shape: 'triangle', fill: 'var(--c-ground)' },
  { shape: 'diamond', fill: 'var(--c-ink)' },
  { shape: 'half', fill: '#ffffff', turn: 180 },
  { shape: 'square-dot', fill: 'var(--c-red)' },
  { shape: 'quarter', fill: 'var(--c-ground)', turn: 90 },
  { shape: 'circle', fill: 'var(--c-red)' },
]

function Shape({ shape, fill, turn = 0 }: { shape: string; fill: string; turn?: number }) {
  const h = TILE / 2
  const rotate = turn ? `rotate(${turn} ${h} ${h})` : undefined
  switch (shape) {
    case 'quarter':
      return <path d={`M0 0 H${TILE} A${TILE} ${TILE} 0 0 1 0 ${TILE} Z`} fill={fill} transform={rotate} />
    case 'circle':
      return <circle cx={h} cy={h} r={h - 4} fill={fill} />
    case 'triangle':
      return <path d={`M0 ${TILE} L${h} 4 L${TILE} ${TILE} Z`} fill={fill} transform={rotate} />
    case 'diamond':
      return <path d={`M${h} 2 L${TILE - 2} ${h} L${h} ${TILE - 2} L2 ${h} Z`} fill={fill} />
    case 'half':
      return <path d={`M0 ${h} A${h} ${h} 0 0 1 ${TILE} ${h} V${TILE} H0 Z`} fill={fill} transform={rotate} />
    default:
      return (
        <>
          <rect width={TILE} height={TILE} rx={10} fill={fill} />
          <circle cx={h} cy={h} r={8} fill="#ffffff" />
        </>
      )
  }
}

export function MeterArt({ className = '' }: { className?: string }) {
  const frames = framesFor(READING)
  const { value, sources } = decode(frames)
  const kept = new Set(sources)

  // Where each character of the reading sits on the display.
  const total = [...value].reduce((sum, c) => sum + (c === '.' ? POINT : DIGIT), 0)
  let left = LCD.x + (LCD.width - total) / 2
  const characters = [...value].map((character, i) => {
    const width = character === '.' ? POINT : DIGIT
    const x = left
    left += width
    return { character, x, width, i }
  })

  return (
    <svg
      className={`meter-art ${className}`.trim()}
      viewBox="0 0 640 480"
      role="img"
      aria-labelledby="meter-art-title"
    >
      <title id="meter-art-title">
        {`An electricity meter showing ${READING}. Boxes find each digit, the recognizer emits one token per time step, repeats and blanks drop out, and the reading ${value} remains.`}
      </title>

      {/* The tiles, popping in one after another. */}
      <g className="meter-tiles">
        {TILES.map((tile, i) => (
          <g
            key={i}
            className="meter-tile"
            style={{ '--t': i } as CSSProperties}
            transform={`translate(${500 + (i % 2) * (TILE + 12)} ${40 + Math.floor(i / 2) * (TILE + 12)})`}
          >
            <Shape {...tile} />
          </g>
        ))}
      </g>

      {/* The meter. */}
      <g className="meter-body">
        <rect x={28} y={36} width={436} height={296} rx={34} fill="var(--c-ground)" stroke="var(--c-ink)" strokeWidth={3} />
        <text x={64} y={80} className="meter-label">
          kWh
        </text>
        <text x={112} y={80} className="meter-label meter-label-quiet">
          single phase
        </text>
        <circle className="meter-led" cx={420} cy={74} r={7} fill="var(--c-red)" />
        <text x={404} y={80} className="meter-label meter-label-quiet" textAnchor="end">
          imp
        </text>
        <rect {...LCD} rx={14} fill="#e2dfd4" stroke="var(--c-ink)" strokeWidth={2} />
        {characters.map(({ character, x, width, i }) => (
          <text key={i} x={x + width / 2} y={194} textAnchor="middle" className="meter-digit">
            {character}
          </text>
        ))}
        {/* Detect: one box per character. */}
        {characters.map(({ character, x, width, i }) =>
          character === '.' ? null : (
            <rect
              key={i}
              className="meter-box"
              style={{ '--i': i } as CSSProperties}
              x={x + 3}
              y={LCD.y + 14}
              width={width - 6}
              height={LCD.height - 28}
              rx={5}
              pathLength={1}
            />
          ),
        )}
        <g className="meter-foot">
          <circle cx={60} cy={304} r={6} />
          <circle cx={432} cy={304} r={6} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((bar) => (
            <rect key={bar} x={186 + bar * 10} y={268} width={bar % 3 ? 3 : 6} height={44} />
          ))}
        </g>
      </g>

      {/* Recognize: one token per time step. */}
      <g className="meter-strip">
        {frames.map((token, j) => {
          const x = STRIP.x + j * STEP
          const dropped = !kept.has(j)
          return (
            <g
              key={j}
              className={dropped ? 'meter-token meter-token-dropped' : 'meter-token'}
              style={{ '--j': j } as CSSProperties}
            >
              <rect x={x} y={STRIP.y} width={CELL} height={44} rx={8} />
              {token === BLANK ? (
                <rect className="meter-blank" x={x + 10} y={STRIP.y + 28} width={14} height={3} />
              ) : (
                <text x={x + CELL / 2} y={STRIP.y + 31} textAnchor="middle">
                  {token}
                </text>
              )}
              {dropped ? <path className="meter-strike" d={`M${x + 5} ${STRIP.y + 39} L${x + CELL - 5} ${STRIP.y + 5}`} pathLength={1} /> : null}
            </g>
          )
        })}
      </g>

      {/* Read: what is left. */}
      <g className="meter-result">
        <text x={40} y={448} className="meter-result-label">
          reads
        </text>
        <rect x={98} y={420} width={150} height={44} rx={22} fill="var(--c-ink)" />
        <text x={173} y={451} textAnchor="middle" className="meter-result-value">
          {value}
        </text>
      </g>
    </svg>
  )
}
