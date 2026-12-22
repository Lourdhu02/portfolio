import { Arrow, BLUE, GROUND, INK, Label, PAPER, RED, Tiles, WHITE, order } from './kit'

/*
 * ECHOME, on ink: a digital twin that remembers across sessions. Turns of a
 * conversation go round a loop; a fact said in the first turn goes into the
 * memory store (three tiers, three discs) and comes back turns later. A
 * laptop marks that all of it runs on your own machine.
 */

export const echomeTitle =
  'Turns of a conversation go round a loop. A fact said in an early turn is written to a memory store of three tiers and recalled turns later. All of it runs on your own device.'

const CENTER = { x: 280, y: 200 }
const RING = 150

// Clockwise from the top: you, the twin, you, the twin.
const TURNS = [
  { angle: -90, fill: WHITE, bars: PAPER, fact: true },
  { angle: 0, fill: BLUE, bars: WHITE },
  { angle: 90, fill: WHITE, bars: PAPER },
  { angle: 180, fill: BLUE, bars: WHITE, fact: true },
]

const BUBBLE = { width: 104, height: 52 }

function Bubble({ angle, fill, bars, fact }: (typeof TURNS)[number]) {
  const radians = (angle * Math.PI) / 180
  const cx = CENTER.x + Math.cos(radians) * RING
  const cy = CENTER.y + Math.sin(radians) * RING
  const x = cx - BUBBLE.width / 2
  const y = cy - BUBBLE.height / 2
  // The tail points along the loop, toward the next turn.
  return (
    <>
      <path d={`M${x + 20} ${y + BUBBLE.height - 2} L${x + 16} ${y + BUBBLE.height + 14} L${x + 36} ${y + BUBBLE.height - 2} Z`} fill={fill} />
      <rect x={x} y={y} width={BUBBLE.width} height={BUBBLE.height} rx={16} fill={fill} />
      <rect x={x + 16} y={y + 16} width={fact ? 44 : 64} height={8} rx={4} fill={bars} />
      <rect x={x + 16} y={y + 30} width={48} height={8} rx={4} fill={bars} />
      {fact ? <circle cx={x + BUBBLE.width - 22} cy={y + 20} r={8} fill={RED} /> : null}
    </>
  )
}

/** One disc of the store: a short cylinder, `y` its top face. */
function Disc({ y, top }: { y: number; top: string }) {
  const { x } = CENTER
  const rx = 62
  const ry = 15
  const depth = 18
  return (
    <>
      <path
        d={`M${x - rx} ${y} V${y + depth} A${rx} ${ry} 0 0 0 ${x + rx} ${y + depth} V${y}`}
        fill={GROUND}
        stroke={INK}
        strokeWidth={2.5}
      />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={top} stroke={INK} strokeWidth={2.5} />
    </>
  )
}

export function EchomeArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'half', fill: GROUND },
          { shape: 'circle', fill: BLUE },
          { shape: 'square-dot', fill: RED, dot: WHITE },
          { shape: 'triangle', fill: GROUND },
          { shape: 'diamond', fill: WHITE },
        ]}
      />

      {/* The loop of turns. */}
      <g className="art-settle">
        <circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={RING}
          fill="none"
          stroke={GROUND}
          strokeWidth={3}
          strokeDasharray="1 12"
          strokeLinecap="round"
        />
        {[-45, 45, 135, 225].map((angle) => {
          const radians = (angle * Math.PI) / 180
          return (
            <path
              key={angle}
              d="M-8 -9 L8 0 L-8 9 Z"
              fill={GROUND}
              transform={`translate(${CENTER.x + Math.cos(radians) * RING} ${CENTER.y + Math.sin(radians) * RING}) rotate(${angle + 90})`}
            />
          )
        })}
      </g>

      {/* The memory store: three tiers. */}
      <g className="art-drop" style={order('--i', 1)}>
        <Disc y={218} top={PAPER} />
        <Disc y={188} top={PAPER} />
        <Disc y={158} top={WHITE} />
      </g>

      {TURNS.map((turn, i) => (
        <g key={turn.angle} className="art-pop" style={order('--i', i + 1)}>
          <Bubble {...turn} />
        </g>
      ))}

      {/* A fact goes in, and comes back later. */}
      <g className="art-pop" style={order('--i', 5)}>
        <Arrow x1={CENTER.x} y1={84} x2={CENTER.x} y2={136} stroke={RED} />
        <Arrow x1={212} y1={212} x2={188} y2={212} stroke={RED} />
        <Label x={292} y={118} fill={GROUND}>
          Fact
        </Label>
      </g>

      {/* On your own device. */}
      <g className="art-pop" style={order('--i', 6)}>
        <Label x={32} y={52} fill={GROUND}>
          On device
        </Label>
        <rect x={40} y={68} width={68} height={42} rx={6} fill="none" stroke={GROUND} strokeWidth={3} />
        <rect x={28} y={112} width={92} height={7} rx={3.5} fill={GROUND} />
      </g>
    </>
  )
}
