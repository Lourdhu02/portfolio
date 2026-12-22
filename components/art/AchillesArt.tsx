import { GROUND, INK, Label, Tiles, Tick, WHITE, order } from './kit'

/*
 * Achilles, on red: labs that rebuild the LLM stack, drawn as a tower of
 * tiles from autograd at the base to mixture of experts at the top. Each lab
 * carries a tick, because each is passed by its tests. A sample of the labs,
 * not all of them.
 */

export const achillesTitle =
  'A tower of labs built from the bottom up: autograd, attention, FlashAttention, DPO and mixture of experts, each with a tick for its passing tests.'

// Bottom to top.
const LABS = ['Autograd', 'Attention', 'FlashAttention', 'DPO', 'MoE']
const FILLS = [GROUND, WHITE, INK, WHITE, GROUND]

const BLOCK = { height: 52, gap: 8, base: 340, widest: 400, step: 26, center: 300 }

export function AchillesArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'square-dot', fill: WHITE, dot: INK },
          { shape: 'half', fill: INK },
          { shape: 'diamond', fill: GROUND },
          { shape: 'circle', fill: INK },
          { shape: 'quarter', fill: WHITE, turn: 270 },
        ]}
      />

      {/* Build upward. */}
      <g className="art-pop">
        <line
          x1={56}
          y1={BLOCK.base - 10}
          x2={56}
          y2={70}
          stroke={WHITE}
          strokeWidth={3}
          strokeDasharray="1 10"
          strokeLinecap="round"
        />
        <path d="M44 72 L56 50 L68 72 Z" fill={WHITE} />
      </g>

      <line x1={84} y1={BLOCK.base + 2} x2={516} y2={BLOCK.base + 2} stroke={INK} strokeWidth={3} strokeLinecap="round" />

      {LABS.map((lab, i) => {
        const width = BLOCK.widest - i * BLOCK.step * 2 + (i % 2 ? 12 : 0)
        const x = BLOCK.center - width / 2 + (i % 2 ? 10 : -6)
        const y = BLOCK.base - (i + 1) * BLOCK.height - i * BLOCK.gap
        const dark = FILLS[i] === INK
        return (
          <g key={lab} className="art-drop" style={order('--i', i)}>
            <rect
              x={x}
              y={y}
              width={width}
              height={BLOCK.height}
              rx={12}
              fill={FILLS[i]}
              stroke={INK}
              strokeWidth={3}
            />
            <Label x={x + 20} y={y + 34} fill={dark ? WHITE : INK}>
              {lab}
            </Label>
            <g className="art-pop" style={order('--i', i + 3)}>
              <Tick cx={x + width - 30} cy={y + BLOCK.height / 2} disc={dark ? WHITE : INK} mark={dark ? INK : WHITE} />
            </g>
          </g>
        )
      })}
    </>
  )
}
