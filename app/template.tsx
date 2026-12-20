import { ViewTransition } from 'react'

/** Pages change like a register: the old one lifts out, the new one rises in. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  )
}
