import type { Metadata } from 'next'
import { PROJECTS } from '@/content/projects'
import { COURSES, TOOLS } from '@/content/truth'
import { Courses } from '@/components/Courses'
import { OpenSource } from '@/components/OpenSource'
import { PageHead } from '@/components/Page'
import { WorkIndex } from '@/components/WorkIndex'
import { pageMeta } from '@/lib/meta'

export const metadata: Metadata = pageMeta({
  title: 'Work',
  description:
    'Seven projects by Lourdu Raju: production OCR, an offline annotation app, open meter-reading engines, an AI curriculum, private document AI, a local agent and a preprint. Plus five tools and four courses.',
  path: '/work/',
})

export default function Work() {
  return (
    <main id="content" tabIndex={-1}>
      <PageHead
        tone="blue"
        meta={`${PROJECTS.length} projects, ${TOOLS.length} tools, ${COURSES.length + 1} courses`}
        title={
          <h1 className="page-title display">
            Work
            <span className="red">.</span>
          </h1>
        }
        lead="One production system, five open-source projects and one preprint. Each has one number, and each number has a source. Below them, the open-source family and the courses."
      />
      <WorkIndex projects={PROJECTS} level={2} />
      <OpenSource />
      <Courses />
    </main>
  )
}
