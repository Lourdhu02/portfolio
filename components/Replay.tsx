'use client'

import { useEffect, useRef } from 'react'

const restart = (card: HTMLElement) => {
  card.setAttribute('data-still', '')
  void card.offsetWidth
  card.removeAttribute('data-still')
}

/**
 * Plays the illustration in its card again: from the button, or when the
 * pointer comes back to the card once it has finished. A card that starts
 * below the fold waits until it is seen.
 */
export function Replay({ label = 'Read again' }: { label?: string }) {
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const card = button.current?.closest<HTMLElement>('[data-replay]')
    if (!card) return
    let played = performance.now()
    const box = card.getBoundingClientRect()
    let observer: IntersectionObserver | undefined
    if (box.top > window.innerHeight * 0.85) {
      card.setAttribute('data-still', '')
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          card.removeAttribute('data-still')
          played = performance.now()
          observer?.disconnect()
        },
        { threshold: 0.4 },
      )
      observer.observe(card)
    }
    const again = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || performance.now() - played < 3500) return
      played = performance.now()
      restart(card)
    }
    card.addEventListener('pointerenter', again)
    return () => {
      observer?.disconnect()
      card.removeEventListener('pointerenter', again)
    }
  }, [])
  return (
    <button
      ref={button}
      type="button"
      className="line-link replay"
      onClick={(event) => {
        const card = event.currentTarget.closest<HTMLElement>('[data-replay]')
        if (card) restart(card)
      }}
    >
      {label}
    </button>
  )
}
