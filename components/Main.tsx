import { ViewTransition, type ComponentProps } from 'react'

/**
 * Every page's main landmark. Pages change like a register: the old one lifts
 * out, the new one rises in. The transition sits on each page rather than in a
 * template or layout, as the Next.js view-transitions guide describes: a layout
 * persists across navigations, and a template.tsx makes Next 16.3's dev tools
 * log a missing-key warning on every page.
 */
export function Main(props: Omit<ComponentProps<'main'>, 'id' | 'tabIndex'>) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main id="content" tabIndex={-1} {...props} />
    </ViewTransition>
  )
}
