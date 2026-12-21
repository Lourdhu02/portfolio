import type { CSSProperties } from 'react'

/**
 * A number set as a register: each character sits in its own slot and rolls
 * up into it. Screen readers get the plain value.
 */
export function Roll({ value }: { value: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="roll-row">
        {[...value].map((character, i) => (
          <span className="roll-slot" key={i}>
            <span className="roll-digit" style={{ '--i': i } as CSSProperties}>
              {character === ' ' ? '\u00a0' : character}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
