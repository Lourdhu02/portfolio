/**
 * The two CTC decoding rules, and the bug from the post-mortem.
 *
 * A CTC recognizer emits one token per time step. The decoder collapses
 * identical neighbours into one and drops blanks, so a blank between two
 * identical tokens is what keeps a genuine repeat. The buggy decoder compared
 * each token with the last token it kept, skipping blanks when it checked for
 * repeats, so 4777.1 came out as 47.1.
 */
export const BLANK = '_'

/** The frame row from the post-mortem, for the reading 4777.1. */
const POST_MORTEM = ['4', '4', BLANK, '7', BLANK, '7', '7', BLANK, '7', BLANK, '.', '1', '1']

/** Readings the hero can be asked to read. Digits and at most one point. */
export const READING = /^(?=.*\d)\d*\.?\d*$/
export const MAX_CHARACTERS = 7

/**
 * A plausible frame row for a reading: each character held for one or two
 * steps, a blank between identical neighbours, and a blank after every other
 * character. A diagram of the rules, not a model's output.
 */
export function framesFor(reading: string): string[] {
  if (reading === '4777.1') return POST_MORTEM
  const frames: string[] = []
  ;[...reading].forEach((character, i) => {
    const previous = frames[frames.length - 1]
    if (previous === character) frames.push(BLANK)
    frames.push(character)
    if (i % 2 === 0 && character !== '.') frames.push(character)
    if (i % 2 === 1 && i < reading.length - 1) frames.push(BLANK)
  })
  return frames
}

export type Decoded = {
  /** The reading the decoder returns. */
  value: string
  /** For each character of it, the frame it comes from. */
  sources: number[]
}

/** The fixed decoder: a blank resets the comparison, so a repeat survives. */
export function decode(frames: string[]): Decoded {
  let value = ''
  const sources: number[] = []
  let previous = ''
  frames.forEach((token, i) => {
    if (token !== BLANK && token !== previous) {
      value += token
      sources.push(i)
    }
    previous = token
  })
  return { value, sources }
}

/** The buggy decoder: blanks are skipped when checking repeats, so they reset nothing. */
export function decodeWithBug(frames: string[]): Decoded {
  let value = ''
  const sources: number[] = []
  let previous = ''
  frames.forEach((token, i) => {
    if (token === BLANK) return
    if (token !== previous) {
      value += token
      sources.push(i)
    }
    previous = token
  })
  return { value, sources }
}

/** Width of a character of the reading in em, in the display face's tabular figures. */
export const widthOf = (character: string) => (character === '.' ? 0.24 : 0.5)
