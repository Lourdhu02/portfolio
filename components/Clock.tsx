'use client'

import { useEffect, useState } from 'react'

const now = () =>
  new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
  })

/**
 * The time in Bengaluru. The server renders an empty slot of fixed width and
 * the time is filled in after hydration, so server and client markup match.
 */
export function Clock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(now())
    tick()
    const id = setInterval(tick, 15000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="clock">
      Bengaluru <span className="clock-time">{time}</span> IST
    </span>
  )
}
