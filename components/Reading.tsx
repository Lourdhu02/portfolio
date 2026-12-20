import type { CSSProperties } from 'react'
import { ReadAgain } from './ReadAgain'

/**
 * The reading from the CTC post-mortem, decoded the way the recognizer does:
 * one token per time step, identical neighbours collapse, and a blank between
 * two tokens keeps a genuine repeat. The frame sequence is a diagram built
 * from those two rules, not a logged model output.
 */
const BLANK = '_'
const FRAMES = ['4', '4', BLANK, '7', BLANK, '7', '7', BLANK, '7', BLANK, '.', '1', '1']
/** For each character of the reading: the frame it comes from, and its slot centre in em. */
const VALUE = [
  { character: '4', source: 0, centre: 0.25 },
  { character: '7', source: 3, centre: 0.75 },
  { character: '7', source: 5, centre: 1.25 },
  { character: '7', source: 8, centre: 1.75 },
  { character: '.', source: 10, centre: 2.12 },
  { character: '1', source: 11, centre: 2.49 },
]
const STAGES = ['Detect', 'Recognize', 'Verify', 'Read']
const kept = new Set(VALUE.map((v) => v.source))

function Glyph({ token }: { token: string }) {
  return token === BLANK ? <i className="blank" /> : <>{token}</>
}

export function Reading({
  still = false,
  id,
  className = '',
}: {
  still?: boolean
  id?: string
  className?: string
}) {
  return (
    <figure className={`reading ${className}`.trim()} data-still={still ? '' : undefined} id={id}>
      <div className="reading-stage" aria-hidden="true">
        <div className="reading-frames display">
          {FRAMES.map((token, j) => {
            const dropped = !kept.has(j)
            const order = FRAMES.slice(0, j).filter((_, k) => !kept.has(k)).length
            return (
              <span
                key={j}
                className={dropped ? 'frame frame-dropped' : 'frame'}
                style={{ '--j': j, '--d': order } as CSSProperties}
              >
                <Glyph token={token} />
                {dropped ? (
                  <span className="frame-ink">
                    <Glyph token={token} />
                  </span>
                ) : null}
              </span>
            )
          })}
        </div>
        <div className="reading-crop">
          <div className="crop-box">
            <i className="corner corner-tl" />
            <i className="corner corner-tr" />
            <i className="corner corner-bl" />
            <i className="corner corner-br" />
          </div>
          <div className="reading-value display">
            {VALUE.map(({ character, source, centre }, i) => (
              <span
                key={i}
                className={character === '.' ? 'value-char value-point' : 'value-char'}
                style={{ '--i': i, '--source': source, '--centre': centre } as CSSProperties}
              >
                {character}
              </span>
            ))}
          </div>
          <i className="reading-rule" />
        </div>
        <ol className="reading-stages">
          {STAGES.map((stage, i) => (
            <li key={stage} style={{ '--s': i } as CSSProperties}>
              {stage}
              <span className="stage-ink">{stage}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="caption">
        <span>
          How the recognizer reads 4777.1. It emits one token per time step. Repeats collapse and
          blanks drop out, so three sevens survive. A diagram of the decoding rules, not a logged
          output.
        </span>
        {still ? null : <ReadAgain />}
      </figcaption>
    </figure>
  )
}
