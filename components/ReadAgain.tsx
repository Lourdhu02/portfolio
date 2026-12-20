'use client'

import { useEffect, useRef } from 'react'

const restart = (figure: HTMLElement) => {
  figure.setAttribute('data-still', '')
  void figure.offsetWidth
  figure.removeAttribute('data-still')
}

/**
 * The reading plays from CSS on load. This adds two things: if the figure
 * was below the fold at load, it plays when it scrolls into view instead,
 * and a control replays it.
 */
export function ReadAgain() {
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const figure = button.current?.closest<HTMLElement>('.reading')
    if (!figure) return
    const stage = figure.querySelector('.reading-stage') ?? figure
    const box = stage.getBoundingClientRect()
    const visible = box.top < window.innerHeight * 0.85 && box.bottom > 0
    if (visible) return
    figure.setAttribute('data-still', '')
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        figure.removeAttribute('data-still')
        observer.disconnect()
      },
      { threshold: 0.5 },
    )
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])
  return (
    <button
      ref={button}
      type="button"
      className="line-link read-again"
      onClick={(event) => {
        const figure = event.currentTarget.closest<HTMLElement>('.reading')
        if (figure) restart(figure)
      }}
    >
      Read again
    </button>
  )
}
