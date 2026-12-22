import { createElement } from 'react'
import { ICONS, type IconName } from '@/lib/icons'

/**
 * A Lucide icon drawn as plain SVG on the server. Icons sit beside a word and
 * never stand in for one, so they are hidden from assistive technology.
 */
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name].map(([tag, attributes], i) => createElement(tag, { key: i, ...attributes }))}
    </svg>
  )
}
