import type { CSSProperties } from 'react'

/**
 * Advance of each character in the display voice (Archivo, width 80, weight
 * 600, tracking -0.03 em), in em, as Roll sets it: one slot per character, so
 * there is no kerning. Measured in Chrome at 1000 px.
 */
const ADVANCE: Record<string, number> = {
  ' ': 0.131,
  '.': 0.217,
  ',': 0.217,
  ':': 0.245,
  '/': 0.25,
  '-': 0.254,
  '+': 0.527,
  '×': 0.527,
  '%': 0.774,
  '@': 0.795,
  ...Object.fromEntries([...'0123456789'].map((digit) => [digit, 0.464])),
  ...Object.fromEntries(
    [...'abcdefghijklmnopqrstuvwxyz'].map((letter, i) => [
      letter,
      [0.447, 0.462, 0.43, 0.462, 0.445, 0.24, 0.448, 0.455, 0.191, 0.188, 0.431, 0.19, 0.694, 0.456, 0.464, 0.462, 0.462, 0.272, 0.41, 0.24, 0.455, 0.4, 0.614, 0.427, 0.399, 0.395][i],
    ]),
  ),
  ...Object.fromEntries(
    [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter, i) => [
      letter,
      [0.55, 0.549, 0.572, 0.576, 0.52, 0.462, 0.619, 0.577, 0.219, 0.454, 0.558, 0.444, 0.709, 0.578, 0.619, 0.528, 0.619, 0.564, 0.515, 0.493, 0.569, 0.526, 0.776, 0.543, 0.542, 0.507][i],
    ]),
  ),
}

/**
 * How wide a value sets in the display voice, in em. A character not in the
 * table counts as wide as the widest one, so an unknown value errs on fitting.
 */
export function emWidth(value: string): number {
  const width = [...value].reduce((sum, character) => sum + (ADVANCE[character] ?? 0.8), 0)
  return Math.round(width * 1000) / 1000
}

/**
 * The style for the element a Roll sits in, so CSS can size the number to the
 * room it has: `font-size: min(<size>, <room> / var(--em))`.
 */
export const fitStyle = (value: string) => ({ '--em': emWidth(value) }) as CSSProperties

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
