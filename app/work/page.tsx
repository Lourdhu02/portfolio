import type { Metadata } from 'next'
import { PROJECTS } from '@/content/projects'
import { COURSES, TOOLS } from '@/content/truth'
import { Courses } from '@/components/Courses'
import { InProgress } from '@/components/InProgress'
import { OpenSource } from '@/components/OpenSource'
import { PageHead } from '@/components/Page'
import { WorkIndex } from '@/components/WorkIndex'
import { pageMeta } from '@/lib/meta'
import { Main } from '@/components/Main'

const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']
/** 4 → "four"; past ten, the figure. */
const word = (n: number) => WORDS[n] ?? String(n)
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

/** Achilles is a course as well as a project, so it is counted with the courses here. */
const courseCount = COURSES.length + 1

export const metadata: Metadata = pageMeta({
  title: 'Work',
  description: `${capital(word(PROJECTS.length))} projects by Lourdu Raju: production OCR, an offline annotation app, open meter-reading engines, an AI curriculum, private document AI, a local agent and a preprint. Plus ${word(TOOLS.length)} tools in progress and ${word(courseCount)} courses.`,
  path: '/work/',
})

export default function Work() {
  return (
    <Main>
      <PageHead
        tone="blue"
        meta={`${PROJECTS.length} projects, ${TOOLS.length} tools, ${courseCount} courses`}
        title={
          <h1 className="page-title display">
            Work
            <span className="red">.</span>
          </h1>
        }
        lead="One production system, five open-source projects and one preprint. Each has one number, and each number has a source. Below them, open source, the courses, and what is still in progress."
      />
      <WorkIndex projects={PROJECTS} level={2} />
      <OpenSource />
      <Courses />
      <InProgress />
    </Main>
  )
}
