'use client'

/** Replays the reading by restarting its CSS animations. */
export function ReadAgain() {
  return (
    <button
      type="button"
      className="line-link read-again"
      onClick={(event) => {
        const figure = event.currentTarget.closest<HTMLElement>('.reading')
        if (!figure) return
        figure.setAttribute('data-still', '')
        void figure.offsetWidth
        figure.removeAttribute('data-still')
      }}
    >
      Read again
    </button>
  )
}
