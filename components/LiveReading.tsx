'use client'

import Link from 'next/link'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { MAX_CHARACTERS, READING, decode, decodeWithBug, framesFor } from '@/lib/ctc'
import { ReadAgain } from './ReadAgain'
import { Reading } from './Reading'

const EXAMPLES = ['4777.1', '1009', '33.30', '88888']

/**
 * The hero's reading, live. Type a meter reading and the decoder reads it
 * again; switch on the bug from the post-mortem and watch the repeats vanish.
 * The first render is the same 4777.1 the server sends, so nothing moves on
 * hydration, and without JavaScript it is the plain figure.
 */
export function LiveReading({ className = '' }: { className?: string }) {
  const [reading, setReading] = useState('4777.1')
  const [draft, setDraft] = useState('4777.1')
  const [buggy, setBuggy] = useState(false)
  const [take, setTake] = useState(0)
  const [error, setError] = useState('')
  const field = useId()
  const hint = useId()
  const figure = useId()

  // Each new reading plays again in place, so focus and scroll position stay where they are.
  useEffect(() => {
    if (!take) return
    const element = document.getElementById(figure)
    if (!element) return
    element.setAttribute('data-still', '')
    void element.offsetWidth
    element.removeAttribute('data-still')
  }, [take, figure])

  const read = (next: string, bug = buggy) => {
    setReading(next)
    setDraft(next)
    setBuggy(bug)
    setError('')
    setTake((n) => n + 1)
  }
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = draft.trim()
    if (!READING.test(value) || value.length > MAX_CHARACTERS) {
      setError(`Digits and at most one point, up to ${MAX_CHARACTERS} characters.`)
      return
    }
    read(value)
  }

  const frames = framesFor(reading)
  const fixed = decode(frames).value
  const broken = decodeWithBug(frames).value
  const caption = buggy ? (
    <>
      The buggy decoder skipped blanks when it checked for repeats, so {reading} reads as{' '}
      <strong>{broken}</strong>
      {broken === fixed ? ', which happens to be right: no repeated digit here' : ''}.{' '}
      <Link href="/writing/ctc-blank-frame-bug/">The post-mortem</Link>.
    </>
  ) : (
    <>
      How the recognizer reads {reading}: one token per time step, repeats collapse, and a blank
      between two tokens keeps a genuine repeat. A diagram of the decoding rules, not a logged output.
    </>
  )

  return (
    <Reading
        id={figure}
        className={`live-reading ${className}`.trim()}
        reading={reading}
        buggy={buggy}
        caption={caption}
        controls={
          <div className="reading-controls">
            <form className="reading-form" onSubmit={submit} noValidate>
              <label htmlFor={field} className="sr-only">
                A meter reading to decode
              </label>
              <input
                id={field}
                className="reading-input"
                inputMode="decimal"
                autoComplete="off"
                spellCheck={false}
                maxLength={MAX_CHARACTERS}
                value={draft}
                aria-describedby={hint}
                aria-invalid={error ? true : undefined}
                onChange={(event) => setDraft(event.target.value.replace(/[^\d.]/g, ''))}
              />
              <button type="submit" className="reading-go">
                Read
              </button>
            </form>
            <p id={hint} className="reading-hint" aria-live="polite">
              {error || `Type a reading, or try ${EXAMPLES.filter((e) => e !== reading).slice(0, 2).join(' or ')}.`}
            </p>
            <div className="reading-switches">
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  type="button"
                  className="reading-chip"
                  aria-pressed={reading === example}
                  onClick={() => read(example)}
                >
                  {example}
                </button>
              ))}
              <button
                type="button"
                className="reading-bug"
                aria-pressed={buggy}
                onClick={() => read(reading, !buggy)}
              >
                {buggy ? 'Fix the decoder' : 'Use the buggy decoder'}
              </button>
              <ReadAgain />
            </div>
            <p className="sr-only" aria-live="polite">
              {`Decoded ${buggy ? 'with the bug' : 'correctly'}: ${buggy ? broken : fixed}.`}
            </p>
          </div>
        }
      />
  )
}
