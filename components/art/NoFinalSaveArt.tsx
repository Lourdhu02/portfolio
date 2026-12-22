import { Arrow, GROUND, INK, PAPER, SHEET, Tiles, WHITE, order } from './kit'

/*
 * No Final Save, on red: a preprint. Pages fanned out, the first with its
 * title block, lines of text, a figure (an agent, saved, resumed) and a page
 * number; a round stamp that says what it is.
 */

export const noFinalSaveTitle =
  'Pages of a preprint fanned out. The first page has its title, lines of text, a figure of an agent saved and resumed, and its page number, under a round stamp that says preprint.'

const PAGE = { x: 176, y: 40, width: 228, height: 320 }
const PIVOT = `${PAGE.x + PAGE.width / 2} ${PAGE.y + PAGE.height / 2}`

const TEXT_LINES = [
  [196, 152, 188],
  [196, 166, 188],
  [196, 180, 140],
  [196, 300, 188],
  [196, 314, 120],
]

export function NoFinalSaveArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'circle', fill: INK },
          { shape: 'quarter', fill: WHITE },
          { shape: 'diamond', fill: GROUND },
          { shape: 'half', fill: INK, turn: 90 },
          { shape: 'square-dot', fill: WHITE, dot: INK },
        ]}
      />

      {/* The pages behind. */}
      <g className="art-fan" style={order('--i', 0)}>
        <rect {...PAGE} rx={12} fill={SHEET} stroke={INK} strokeWidth={3} transform={`rotate(-8 ${PIVOT})`} />
      </g>
      <g className="art-fan" style={order('--i', 1)}>
        <g transform={`rotate(6 ${PIVOT})`}>
        <rect {...PAGE} rx={12} fill={GROUND} stroke={INK} strokeWidth={3} />
        <text x={PAGE.x + PAGE.width - 20} y={PAGE.y + PAGE.height - 16} textAnchor="end" className="art-label" fill={INK} style={{ fontSize: 15 }}>
          2
        </text>
        </g>
      </g>

      {/* The first page. */}
      <g className="art-settle" style={order('--i', 2)}>
        <rect {...PAGE} rx={12} fill={WHITE} stroke={INK} strokeWidth={3} />
        <text x={196} y={86} className="art-title" fill={INK}>
          No Final
        </text>
        <text x={196} y={114} className="art-title" fill={INK}>
          Save
        </text>
        <rect x={196} y={128} width={96} height={7} rx={3.5} fill={INK} />
        {TEXT_LINES.map(([x, y, width]) => (
          <rect key={y} x={x} y={y} width={width} height={6} rx={3} fill={PAPER} />
        ))}

        {/* The figure: an agent, saved, resumed. */}
        <rect x={196} y={200} width={188} height={84} rx={10} fill={SHEET} />
        <circle cx={226} cy={242} r={14} fill={INK} />
        <g>
          <rect x={274} y={228} width={28} height={28} rx={6} fill="none" stroke={INK} strokeWidth={2} strokeDasharray="2 4" strokeLinecap="round" />
          <circle cx={288} cy={242} r={4} fill={INK} />
        </g>
        <circle cx={354} cy={242} r={14} fill={INK} />
        <Arrow x1={244} y1={242} x2={268} y2={242} stroke={INK} width={2} />
        <Arrow x1={308} y1={242} x2={334} y2={242} stroke={INK} width={2} />

        <text x={PAGE.x + PAGE.width / 2} y={346} textAnchor="middle" className="art-label" fill={INK} style={{ fontSize: 15 }}>
          1
        </text>
      </g>

      {/* The stamp. */}
      <g className="art-stamp" style={order('--i', 4)}>
        <g transform="rotate(8 448 312)">
        <circle cx={448} cy={312} r={56} fill={INK} />
        <circle cx={448} cy={312} r={48} fill="none" stroke={WHITE} strokeWidth={1.5} strokeDasharray="2 4" />
        <text x={448} y={317} textAnchor="middle" className="art-label" fill={WHITE} style={{ fontSize: 16 }}>
          Preprint
        </text>
        </g>
      </g>
    </>
  )
}
