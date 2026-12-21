'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A short silent film that loops. It plays on its own only where motion is
 * welcome and only while it is on screen; a button beside it stops and starts
 * it. Without JavaScript the poster stands in for it.
 */
export function Film({
  mp4,
  webm,
  poster,
  width,
  height,
  label,
}: {
  mp4: string
  webm: string
  poster: string
  width: number
  height: number
  label: string
}) {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [wanted, setWanted] = useState<boolean | null>(null)

  useEffect(() => {
    const element = video.current
    if (!element) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let want = wanted ?? !still.matches
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && want) element.play().catch(() => {})
      else element.pause()
    })
    watcher.observe(element)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    element.addEventListener('play', onPlay)
    element.addEventListener('pause', onPause)
    return () => {
      want = false
      watcher.disconnect()
      element.removeEventListener('play', onPlay)
      element.removeEventListener('pause', onPause)
    }
  }, [wanted])

  const toggle = () => {
    const element = video.current
    if (!element) return
    if (element.paused) {
      setWanted(true)
      element.play().catch(() => {})
    } else {
      setWanted(false)
      element.pause()
    }
  }

  return (
    <div className="film">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        width={width}
        height={height}
        aria-label={label}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
      <button type="button" className="film-control caption" onClick={toggle} aria-pressed={playing}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  )
}
