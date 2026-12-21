import type { CSSProperties, ReactNode } from 'react'
import { BLANK, decode, decodeWithBug, framesFor, widthOf } from '@/lib/ctc'
import { ReadAgain } from './ReadAgain'

/**
 * A reading, decoded the way the recognizer does: one token per time step,
 * identical neighbours collapse, and a blank between two tokens keeps a
 * genuine repeat. The frame sequence is a diagram built from those two
 * rules, not a logged model output.
 */
const STAGES = ['Detect', 'Recognize', 'Verify', 'Read']

function Glyph({ token }: { token: string }) {
  return token === BLANK ? <i className="blank" /> : <>{token}</>
}

export function Reading({
  reading = '4777.1',
  buggy = false,
  still = false,
  id,
  className = '',
  caption,
  controls,
}: {
  reading?: string
  /** Decode with the bug from the post-mortem. */
  buggy?: boolean
  still?: boolean
  id?: string
  className?: string
  /** Replaces the default caption. */
  caption?: ReactNode
  /** Shown under the caption, in place of the Read again control. */
  controls?: ReactNode
}) {
  const frames = framesFor(reading)
  const { value, sources } = (buggy ? decodeWithBug : decode)(frames)
  const kept = new Set(sources)
  let left = 0
  const characters = [...value].map((character, i) => {
    const width = widthOf(character)
    const centre = left + width / 2
    left += width
    return { character, source: sources[i], centre }
  })
  return (
    <figure
      className={`reading ${className}`.trim()}
      data-still={still ? '' : undefined}
      data-buggy={buggy ? '' : undefined}
      id={id}
      style={{ '--n': frames.length, '--value-em': left } as CSSProperties}
    >
      <div className="reading-stage" aria-hidden="true">
        <div className="reading-frames display">
          {frames.map((token, j) => {
            const dropped = !kept.has(j)
            const order = frames.slice(0, j).filter((_, k) => !kept.has(k)).length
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
            {characters.map(({ character, source, centre }, i) => (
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
          {caption ?? (
            <>
              How the recognizer reads {reading}. It emits one token per time step. Repeats collapse and
              blanks drop out, so three sevens survive. A diagram of the decoding rules, not a logged
              output.
            </>
          )}
        </span>
        {still ? null : (controls ?? <ReadAgain />)}
      </figcaption>
    </figure>
  )
}
