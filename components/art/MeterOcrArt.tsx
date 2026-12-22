import { Arrow, GROUND, INK, Label, PAPER, RED, Tiles, WHITE, order } from './kit'

/*
 * Meter OCR, on red: one photo in, one reading out. A snapshot of a meter,
 * an oriented box around its display, the straightened crop, the reading.
 * The reading is a drawn example, not a logged output.
 */

const READING = '0362.8'

export const meterOcrTitle =
  'A photograph of an electricity meter. An oriented box finds its display, the display is cropped and straightened, and one reading comes out.'

export function MeterOcrArt() {
  return (
    <>
      <Tiles
        tiles={[
          { shape: 'diamond', fill: INK },
          { shape: 'circle', fill: WHITE },
          { shape: 'quarter', fill: GROUND, turn: 90 },
          { shape: 'square-dot', fill: INK, dot: WHITE },
          { shape: 'half', fill: WHITE, turn: 180 },
        ]}
      />

      <Label x={40} y={44} fill={WHITE}>
        Photo
      </Label>

      {/* The snapshot, a little crooked, as photos from the field are. */}
      <g className="art-settle">
        <g transform="rotate(-4 142 206)">
        <rect x={40} y={68} width={204} height={276} rx={18} fill={WHITE} stroke={INK} strokeWidth={3} />
        <rect x={62} y={92} width={160} height={228} rx={24} fill={GROUND} stroke={INK} strokeWidth={3} />
        <circle cx={198} cy={114} r={6} fill={RED} />
        <rect x={84} y={134} width={116} height={56} rx={8} fill={PAPER} stroke={INK} strokeWidth={2} />
        <text x={142} y={174} textAnchor="middle" className="art-digits" fill={INK} style={{ fontSize: 34 }}>
          {READING.slice(0, 4)}
        </text>
        <g fill={INK}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((bar) => (
            <rect key={bar} x={104 + bar * 9} y={232} width={bar % 3 ? 3 : 5} height={40} />
          ))}
          <circle cx={84} cy={298} r={5} />
          <circle cx={200} cy={298} r={5} />
        </g>
        {/* Detect: the oriented box, with its corner handles. */}
        <g className="art-find">
          <rect
            className="art-trace"
            x={74}
            y={124}
            width={136}
            height={76}
            rx={6}
            fill="none"
            stroke={RED}
            strokeWidth={3}
            pathLength={1}
          />
          {[
            [74, 124],
            [210, 124],
            [74, 200],
            [210, 200],
          ].map(([cx, cy], i) => (
            <rect key={i} x={cx - 6} y={cy - 6} width={12} height={12} rx={2} fill={WHITE} stroke={INK} strokeWidth={2} />
          ))}
        </g>
        </g>
      </g>

      <Arrow x1={262} y1={150} x2={298} y2={150} stroke={WHITE} />

      {/* Crop: the display alone, straightened. */}
      <g className="art-pop" style={order('--i', 1)}>
        <Label x={312} y={92} fill={WHITE}>
          Crop
        </Label>
        <rect x={312} y={104} width={216} height={92} rx={14} fill={PAPER} stroke={INK} strokeWidth={3} />
        <text x={420} y={170} textAnchor="middle" className="art-digits" fill={INK} style={{ fontSize: 58 }}>
          {READING}
        </text>
      </g>

      <Arrow x1={464} y1={208} x2={464} y2={246} stroke={WHITE} />

      {/* Read: one value. */}
      <g className="art-pop" style={order('--i', 2)}>
        <Label x={312} y={296} fill={WHITE}>
          Reads
        </Label>
        <rect x={400} y={256} width={128} height={60} rx={30} fill={INK} />
        <text x={464} y={297} textAnchor="middle" className="art-value" fill={WHITE}>
          {READING}
        </text>
      </g>
    </>
  )
}
