import { METRICS } from '@/content/truth'
import { Arrow, BLUE, GROUND, INK, Label, PAPER, RED, SegmentDigit, SHEET, Tiles, WHITE, order } from './kit'

/*
 * SVTR engines, on ink: three CTC recognizers, three panels. A seven-segment
 * display; the rolling drums of an analog register, one wheel caught between
 * digits; and SVTRv3's views of one crop, blended by a gate into a lamp head
 * that lights segments. Each panel ends in the same CTC decoder.
 */

const VIEWS = METRICS.svtr.views.value

export const svtrTitle = `Three recognizers in three panels: a seven-segment display, rolling drum wheels with one wheel between two digits, and ${VIEWS} views of one crop blended by a gate into a lamp head. Each ends in a CTC decoder.`

const PANEL = { y: 48, width: 152, height: 304 }
const PANELS = [32, 196, 360]

// The drum: three wheels, the last one rolling between 7 and 8.
const WHEEL = { y: 112, width: 30, height: 92 }
const WHEELS = [
  { x: 219, digits: ['9', '0', '1'], offset: 0 },
  { x: 253, digits: ['3', '4', '5'], offset: 0 },
  { x: 287, digits: ['7', '8', '9'], offset: -27 },
]

// One fill per view of the crop.
const VIEW_FILLS = [PAPER, INK, BLUE, SHEET, RED, PAPER, INK, SHEET, BLUE]

function Decoder({ x }: { x: number }) {
  const cx = x + PANEL.width / 2
  return (
    <>
      <Arrow x1={cx} y1={256} x2={cx} y2={288} stroke={INK} />
      <rect x={cx - 48} y={296} width={96} height={36} rx={18} fill={INK} />
      <text x={cx} y={321} textAnchor="middle" className="art-label" fill={WHITE}>
        CTC
      </text>
    </>
  )
}

export function SvtrArt() {
  const viewSize = 22
  const viewGap = 5
  const viewColumns = Math.ceil(Math.sqrt(VIEWS))
  const gridWidth = viewColumns * viewSize + (viewColumns - 1) * viewGap
  const gridX = PANELS[2] + (PANEL.width - gridWidth) / 2

  return (
    <>
      <Tiles
        tiles={[
          { shape: 'circle', fill: RED },
          { shape: 'quarter', fill: GROUND, turn: 180 },
          { shape: 'diamond', fill: BLUE },
          { shape: 'square-dot', fill: GROUND, dot: INK },
          { shape: 'triangle', fill: WHITE },
        ]}
      />

      <defs>
        <clipPath id="art-svtr-wheels">
          {WHEELS.map(({ x }) => (
            <rect key={x} x={x} y={WHEEL.y} width={WHEEL.width} height={WHEEL.height} rx={6} />
          ))}
        </clipPath>
      </defs>

      {PANELS.map((x, i) => (
        <g key={x} className="art-drop" style={order('--i', i)}>
          <rect x={x} y={PANEL.y} width={PANEL.width} height={PANEL.height} rx={20} fill={GROUND} />
        </g>
      ))}

      {/* Seven segments. */}
      <g className="art-pop" style={order('--i', 1)}>
        <Label x={PANELS[0] + 16} y={80} fill={INK} size={19}>
          Segment
        </Label>
        <rect x={44} y={96} width={128} height={124} rx={12} fill={PAPER} stroke={INK} strokeWidth={2} />
        <SegmentDigit x={55} y={110} width={50} height={96} thick={9} on="abged" lit={INK} unlit={GROUND} />
        <SegmentDigit x={111} y={110} width={50} height={96} thick={9} on="afgcd" lit={INK} unlit={GROUND} />
        <Decoder x={PANELS[0]} />
      </g>

      {/* Rolling drums. */}
      <g className="art-pop" style={order('--i', 2)}>
        <Label x={PANELS[1] + 16} y={80} fill={INK} size={19}>
          Drum
        </Label>
        <rect x={208} y={100} width={128} height={116} rx={12} fill={INK} />
        <g clipPath="url(#art-svtr-wheels)">
          {WHEELS.map(({ x, digits, offset }) => (
            <g key={x}>
              <rect x={x} y={WHEEL.y} width={WHEEL.width} height={WHEEL.height} fill={WHITE} />
              {digits.map((digit, d) => (
                <text
                  key={d}
                  x={x + WHEEL.width / 2}
                  y={WHEEL.y + 60 + (d - 1) * 54 + offset}
                  textAnchor="middle"
                  className="art-digits"
                  fill={INK}
                  style={{ fontSize: 40 }}
                >
                  {digit}
                </text>
              ))}
            </g>
          ))}
        </g>
        {/* The reading line, marked on the bezel. */}
        <path d="M208 150 L218 158 L208 166 Z" fill={RED} />
        <path d="M336 150 L326 158 L336 166 Z" fill={RED} />
        <Decoder x={PANELS[1]} />
      </g>

      {/* Views of one crop, a gate, a lamp head. */}
      <g className="art-pop" style={order('--i', 3)}>
        <Label x={PANELS[2] + 16} y={80} fill={INK} size={19}>
          Lamp
        </Label>
        {Array.from({ length: VIEWS }, (_, v) => (
          <rect
            key={v}
            x={gridX + (v % viewColumns) * (viewSize + viewGap)}
            y={96 + Math.floor(v / viewColumns) * (viewSize + viewGap)}
            width={viewSize}
            height={viewSize}
            rx={5}
            fill={VIEW_FILLS[v % VIEW_FILLS.length]}
            stroke={INK}
            strokeWidth={1.5}
          />
        ))}
        <path d={`M${gridX} 180 H${gridX + gridWidth} L${PANELS[2] + 76} 194 Z`} fill={INK} />
        <SegmentDigit x={PANELS[2] + 59} y={200} width={34} height={52} thick={7} on="abcdg" lit={RED} unlit={PAPER} />
        <circle cx={PANELS[2] + 101} cy={248} r={4} fill={PAPER} />
        <Decoder x={PANELS[2]} />
      </g>
    </>
  )
}
