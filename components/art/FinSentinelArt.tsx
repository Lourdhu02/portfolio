import { Arrow, BLUE, GROUND, INK, Label, PAPER, RED, Tiles, WHITE, order } from './kit'

/*
 * FinSentinelAI, on blue: local document Q&A with keyword retrieval.
 * Documents, a lens that matches the keyword, a ranked list of hits, and
 * a crossed-out cloud, because nothing leaves the machine.
 */

export const finSentinelTitle =
  'A stack of documents, a lens that matches a keyword in them, and a ranked list of results, first to third. A crossed-out cloud: nothing leaves the machine.'

const LINES = [
  [64, 72],
  [64, 56],
  [64, 72, true],
  [64, 40],
] as const

const RANKS = [
  { y: 64, score: 120 },
  { y: 136, score: 88 },
  { y: 208, score: 56 },
]

export function FinSentinelArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'circle', fill: WHITE },
          { shape: 'triangle', fill: RED },
          { shape: 'quarter', fill: GROUND, turn: 90 },
          { shape: 'diamond', fill: INK },
          { shape: 'square-dot', fill: WHITE, dot: BLUE },
        ]}
      />

      {/* The documents. */}
      <g className="art-drop">
        <rect x={44} y={76} width={112} height={148} rx={10} fill={PAPER} stroke={INK} strokeWidth={3} transform="rotate(-9 100 150)" />
        <rect x={40} y={84} width={112} height={148} rx={10} fill={GROUND} stroke={INK} strokeWidth={3} transform="rotate(-4 96 158)" />
        <rect x={36} y={92} width={112} height={148} rx={10} fill={WHITE} stroke={INK} strokeWidth={3} />
        <rect x={52} y={110} width={52} height={10} rx={5} fill={INK} />
        {LINES.map(([x, width, match], i) => (
          <rect key={i} x={x - 12} y={140 + i * 22} width={width} height={8} rx={4} fill={match ? RED : PAPER} />
        ))}
      </g>

      <Arrow x1={162} y1={166} x2={188} y2={166} stroke={WHITE} />

      {/* The lens: a keyword, matched. */}
      <g className="art-pop" style={order('--i', 1)}>
        <line x1={270} y1={200} x2={300} y2={230} stroke={INK} strokeWidth={12} strokeLinecap="round" />
        <circle cx={240} cy={166} r={46} fill={GROUND} stroke={INK} strokeWidth={3} />
        <rect x={210} y={146} width={44} height={8} rx={4} fill={PAPER} />
        <rect x={210} y={162} width={60} height={12} rx={6} fill={RED} />
        <rect x={210} y={182} width={36} height={8} rx={4} fill={PAPER} />
        <Label x={240} y={268} fill={WHITE} anchor="middle">
          Keyword
        </Label>
      </g>

      {/* The ranked hits. */}
      {RANKS.map(({ y, score }, i) => (
        <g key={y} className="art-pop" style={order('--i', i + 2)}>
          <rect x={328} y={y} width={200} height={56} rx={14} fill={WHITE} stroke={INK} strokeWidth={3} />
          <circle cx={356} cy={y + 28} r={16} fill={INK} />
          <text x={356} y={y + 35} textAnchor="middle" className="art-label" fill={WHITE}>
            {i + 1}
          </text>
          <rect x={384} y={y + 18} width={score} height={8} rx={4} fill={BLUE} />
          <rect x={384} y={y + 32} width={96} height={6} rx={3} fill={PAPER} />
        </g>
      ))}

      {/* No cloud. */}
      <g className="art-pop" style={order('--i', 5)}>
        <path
          d="M58 356 H122 A18 18 0 0 0 118 320 A26 26 0 0 0 70 314 A20 20 0 0 0 58 356 Z"
          fill="none"
          stroke={WHITE}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <line x1={52} y1={366} x2={130} y2={302} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <Label x={148} y={344} fill={WHITE}>
          No cloud
        </Label>
      </g>
    </>
  )
}
