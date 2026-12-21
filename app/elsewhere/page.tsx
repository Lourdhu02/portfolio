import type { Metadata } from 'next'
import { COURSES, TRUTH, PREPRINT_PAGES, SOCIAL_SOURCES, type Source } from '@/content/truth'
import { getStats } from '@/lib/stats'
import { PageHead } from '@/components/Page'
import { SourceLink } from '@/components/Source'
import { pageMeta } from '@/lib/meta'

export const metadata: Metadata = pageMeta({
  title: 'Elsewhere',
  description:
    'Where to find Lourdu Raju: code, models, notebooks, notes and the studio.',
  path: '/elsewhere/',
})

type Profile = {
  name: string
  handle: string
  description: string
  href: string
  stat?: string
  source?: Source
  snapshot?: boolean
}

export default async function Elsewhere() {
  const stats = await getStats()
  const { links } = TRUTH.identity
  const profiles: Profile[] = [
    {
      name: 'GitHub',
      handle: '@Lourdhu02',
      description: 'Lannotex, Achilles, the five tools and the courses. The meter-reading engines are under @lourdu-raju.',
      href: links.github,
      stat: `${stats.repos} repositories, ${stats.followers} followers`,
      source: SOCIAL_SOURCES.github,
      snapshot: stats.githubFallback,
    },
    {
      name: 'PyPI',
      handle: 'lannotex',
      description: 'The annotation app, installed with pip.',
      href: links.lannotexPypi,
      stat: `${stats.downloads} downloads last month`,
      source: SOCIAL_SOURCES.pypistats,
      snapshot: stats.pypiFallback,
    },
    {
      name: 'Hugging Face',
      handle: 'lourdhu02',
      description: 'Models, datasets and Spaces I publish.',
      href: links.huggingface,
      // The model count is shown only once there is a model to count.
      ...(stats.models > 0
        ? {
            stat: `${stats.models} ${stats.models === 1 ? 'model' : 'models'}`,
            source: SOCIAL_SOURCES.huggingface,
            snapshot: stats.huggingfaceFallback,
          }
        : {}),
    },
    {
      name: 'Kaggle',
      handle: 'blourdhuraju',
      description: 'Notebooks on computer vision and tabular ML, in a 150-notebook challenge.',
      href: links.kaggle,
      stat: '17 of 150 notebooks published',
      source: COURSES.find((c) => c.slug === 'kaggle-notebooks')!.facts[0].source,
    },
    {
      name: 'X',
      handle: '@_lourdhu',
      description: 'Short notes on inference, OCR and what I’m building.',
      href: links.x,
    },
    {
      name: 'LinkedIn',
      handle: '/in/lourdhu',
      description: 'Work history and longer updates.',
      href: links.linkedin,
    },
    {
      name: 'spacedrift',
      handle: 'spacedrift.in',
      description: 'My ML studio: document AI and research ops.',
      href: links.studio,
      stat: `${TRUTH.studio.team} people, ${TRUTH.studio.clients} clients`,
      source: TRUTH.studio.source,
    },
    {
      name: 'PhilArchive',
      handle: 'No Final Save',
      description: 'A preprint on identity in persistent AI agents.',
      href: links.preprint,
      stat: `${PREPRINT_PAGES.value} pages`,
      source: PREPRINT_PAGES.source,
    },
    {
      name: 'Instagram',
      handle: '@lourdu_02',
      description: 'Life outside the terminal.',
      href: links.instagram,
    },
  ]
  return (
    <main id="content" tabIndex={-1}>
      <PageHead
        tone="blue"
        meta="Nine places"
        title={
          <h1 className="page-title display">
            Elsewhere
            <span className="red">.</span>
          </h1>
        }
        lead="Code, models, notebooks, short notes and the studio."
      />
      <ul className="notes">
        {profiles.map((profile) => (
          <li className="grid notes-row" key={profile.name}>
            <div className="meta caption">
              <p>{profile.handle}</p>
              {profile.stat ? (
                <div className="source">
                  <span>
                    {profile.stat}
                    {profile.snapshot ? ', last verified snapshot' : ''}.
                  </span>{' '}
                  {profile.source ? <SourceLink source={profile.source} /> : null}
                </div>
              ) : null}
            </div>
            <div className="body">
              <h2 className="notes-title display">
                <a href={profile.href} rel="me noreferrer">
                  {profile.name}
                </a>
              </h2>
              <p className="notes-summary">{profile.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}
