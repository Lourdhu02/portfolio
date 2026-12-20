import type { Metadata } from 'next'
import { PROJECTS } from '@/content/projects'
import { PageHead } from '@/components/Page'
import { WorkIndex } from '@/components/WorkIndex'
import { siteAddress } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Six projects by Lourdhu Raju: production OCR, an open-source AI curriculum, text recognition research, local agents, private document AI and a preprint.',
  alternates: { canonical: siteAddress('/work/') },
}

export default function Work() {
  return (
    <main id="content" tabIndex={-1}>
      <PageHead
        meta="Six projects, 2025 to 2026"
        title={<h1 className="page-title display">
            Work<span className="red">.</span>
          </h1>}
        lead="One production system, four open-source projects and one preprint. Each has one number, and each number has a source."
      />
      <WorkIndex projects={PROJECTS} level={2} />
    </main>
  )
}
