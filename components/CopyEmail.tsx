'use client'

import { useRef, useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState('Copy')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  return (
    <button
      type="button"
      className="line-link"
      aria-label={label === 'Copy' ? 'Copy email address' : undefined}
      onClick={async () => {
        clearTimeout(timer.current)
        try {
          await navigator.clipboard.writeText(email)
          setLabel('Copied')
        } catch {
          setLabel('Select the address to copy')
        }
        timer.current = setTimeout(() => setLabel('Copy'), 2500)
      }}
    >
      <span aria-live="polite">{label}</span>
    </button>
  )
}
