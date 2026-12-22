import { BLUE, GROUND, INK, Label, RED, Tiles, Tick, WHITE, order } from './kit'

/*
 * Lannotex, on blue: offline image annotation. A toolbar of shapes, an image
 * with a box and a polygon drawn on it, the file kept on your own disk, and
 * an edit that lands well inside its latency budget.
 */

export const lannotexTitle =
  'An annotation canvas: a toolbar of shapes, an image with a box around one object and a polygon around another, the file kept on your own disk, and an edit that lands inside its latency budget.'

// The polygon's points, around the triangle in the image.
const POLYGON = [
  [324, 252],
  [404, 92],
  [484, 252],
]

export function LannotexArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'quarter', fill: WHITE },
          { shape: 'square-dot', fill: RED, dot: WHITE },
          { shape: 'triangle', fill: GROUND },
          { shape: 'diamond', fill: INK },
          { shape: 'half', fill: WHITE },
        ]}
      />

      {/* The toolbar: box (chosen), polygon, point, class. */}
      <g className="art-settle">
        <rect x={32} y={40} width={56} height={232} rx={16} fill={INK} />
        <rect x={40} y={50} width={40} height={40} rx={10} fill={RED} />
        <g fill="none" stroke={WHITE} strokeWidth={2.5} strokeLinejoin="round">
          <rect x={49} y={60} width={22} height={20} rx={3} />
          <path d="M60 106 L73 116 L68 132 L52 132 L47 116 Z" />
          <circle cx={60} cy={172} r={10} />
          <path d="M46 218 H64 L74 228 L64 238 H46 Z" />
        </g>
        <circle cx={60} cy={172} r={4} fill={WHITE} />
        <circle cx={53} cy={228} r={3} fill={WHITE} />
      </g>

      {/* The image, drawn from flat shapes. */}
      <g className="art-settle" style={order('--i', 1)}>
        <rect x={104} y={40} width={424} height={232} rx={16} fill={WHITE} stroke={INK} strokeWidth={3} />
        <circle cx={204} cy={168} r={46} fill={RED} />
        <path d={`M${330} ${246} L${404} ${104} L${478} ${246} Z`} fill={BLUE} />
      </g>

      {/* A box, with its class. */}
      <g className="art-pop" style={order('--i', 2)}>
        <rect
          className="art-trace"
          x={148}
          y={112}
          width={112}
          height={112}
          rx={4}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          pathLength={1}
        />
        <rect x={148} y={76} width={74} height={28} rx={6} fill={INK} />
        <text x={185} y={96} textAnchor="middle" className="art-label" fill={WHITE} style={{ fontSize: 17 }}>
          Box
        </text>
      </g>

      {/* A polygon, point by point. */}
      <g className="art-pop" style={order('--i', 3)}>
        <path
          className="art-trace"
          d={`M${POLYGON.map(([x, y]) => `${x} ${y}`).join(' L')} Z`}
          fill="none"
          stroke={INK}
          strokeWidth={3}
          strokeLinejoin="round"
          pathLength={1}
        />
        {POLYGON.map(([x, y], i) => (
          <rect key={i} x={x - 7} y={y - 7} width={14} height={14} rx={3} fill={WHITE} stroke={INK} strokeWidth={2.5} />
        ))}
      </g>

      {/* On your disk: a drive, and nowhere else. */}
      <g className="art-pop" style={order('--i', 4)}>
        <path d="M32 306 V346 A28 9 0 0 0 88 346 V306" fill={WHITE} stroke={INK} strokeWidth={2.5} />
        <path d="M32 326 A28 9 0 0 0 88 326" fill="none" stroke={INK} strokeWidth={2} />
        <ellipse cx={60} cy={306} rx={28} ry={9} fill={GROUND} stroke={INK} strokeWidth={2.5} />
        <Label x={102} y={334} fill={WHITE}>
          On disk
        </Label>
      </g>

      {/* An edit, well inside its budget. */}
      <g className="art-pop" style={order('--i', 5)}>
        <Label x={264} y={308} fill={WHITE}>
          Edit
        </Label>
        <Label x={498} y={308} fill={WHITE} anchor="end">
          Budget
        </Label>
        <rect x={264} y={320} width={264} height={22} rx={11} fill="none" stroke={WHITE} strokeWidth={2.5} />
        <rect className="art-grow" x={264} y={320} width={56} height={22} rx={11} fill={WHITE} />
        <line x1={506} y1={292} x2={506} y2={358} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <Tick cx={322} cy={331} r={13} disc={INK} mark={WHITE} />
      </g>
    </>
  )
}
