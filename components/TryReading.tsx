'use client'

import Link from 'next/link'
import { useId, useState, type FormEvent } from 'react'
import { BLANK, MAX_CHARACTERS, READING, decode, decodeWithBug, framesFor } from '@/lib/ctc'

const EXAMPLES = ['1009', '33.30', '4777.1']

/**
 * Type a meter reading and see the tokens the recognizer would emit for it
 * and what the decoder keeps. The switch puts back the bug from the
 * post-mortem, where blanks stopped protecting repeats.
 */
export function TryReading() {
  const [reading, setReading] = useState('4777.1')
  const [draft, setDraft] = useState('4777.1')
  const [buggy, setBuggy] = useState(false)
  const [error, setError] = useState('')
  const field = useId()
  const hint = useId()

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = draft.trim()
    if (!READING.test(value) || value.length > MAX_CHARACTERS) {
      setError(`Digits and at most one point, up to ${MAX_CHARACTERS} characters.`)
      return
    }
    setError('')
    setReading(value)
  }

  const frames = framesFor(reading)
  const result = (buggy ? decodeWithBug : decode)(frames)
  const kept = new Set(result.sources)
  const right = decode(frames).value

  return (
    <div className="try">
      <form className="try-form" onSubmit={submit} noValidate>
        <label htmlFor={field} className="sr-only">
          A meter reading to decode
        </label>
        <input
          id={field}
          className="try-input"
          inputMode="decimal"
          autoComplete="off"
          spellCheck={false}
          maxLength={MAX_CHARACTERS}
          value={draft}
          aria-describedby={hint}
          aria-invalid={error ? true : undefined}
          onChange={(event) => setDraft(event.target.value.replace(/[^\d.]/g, ''))}
        />
        <button type="submit" className="try-go">
          Read
        </button>
      </form>
      <p id={hint} className="caption try-hint">
        {error ||
          `Digits and one point. Try ${EXAMPLES.filter((example) => example !== reading).slice(0, 2).join(' or ')}.`}
      </p>
      <ol className="try-tokens" aria-hidden="true">
        {frames.map((token, j) => (
          <li key={`${reading}-${j}`} data-dropped={kept.has(j) ? undefined : ''}>
            {token === BLANK ? <i /> : token}
          </li>
        ))}
      </ol>
      <p className="try-result">
        <span className="caption">Reads as</span>{' '}
        <strong className="display" data-wrong={result.value !== right ? '' : undefined}>
          {result.value}
        </strong>
      </p>
      <label className="try-bug">
        <input type="checkbox" role="switch" checked={buggy} onChange={(event) => setBuggy(event.target.checked)} />
        <span>Buggy decoder</span>
      </label>
      {buggy ? (
        <p className="caption try-note">
          {result.value === right ? 'No digit repeats back to back, so the bug changes nothing here. ' : 'Blanks no longer protect repeats, so digits vanish. '}
          <Link href="/writing/ctc-blank-frame-bug/">The post-mortem</Link>
        </p>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {error || `${reading} decodes ${buggy ? 'with the bug ' : ''}as ${result.value}.`}
      </p>
    </div>
  )
}
