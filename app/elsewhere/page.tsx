import type { Metadata } from 'next'
import { COURSES, TRUTH, PREPRINT_PAGES, SOCIAL_SOURCES, type Source } from '@/content/truth'
import { getStats } from '@/lib/stats'
import { PageHead, Tiles } from '@/components/Page'
import { Icon } from '@/components/Icon'
import type { IconName } from '@/lib/icons'
import { SourceLink } from '@/components/Source'
import { pageMeta } from '@/lib/meta'
import { Main } from '@/components/Main'
import { PROFILES, placesLabel, type ProfileName } from '@/components/nav'

export const metadata: Metadata = pageMeta({
  title: 'Elsewhere',
  description:
    'Where to find Lourdu Raju: code, a Python package, notebooks, notes and the studio.',
  path: '/elsewhere/',
})

/** What the page says about a place; its name and address come from PROFILES. */
type Detail = {
  handle: string
  description: string
  stat?: string
  source?: Source
  snapshot?: boolean
}

/**
 * Each place's icon, and the field the larger cards take. Lucide has no brand
 * logos, so each icon says what the place is for, beside its name.
 */
const LOOK: Record<ProfileName, { icon: IconName; tone?: 'red' | 'blue' | 'ink' }> = {
  GitHub: { icon: 'code-xml', tone: 'red' },
  PyPI: { icon: 'package' },
  'Hugging Face': { icon: 'brain' },
  Kaggle: { icon: 'trophy' },
  X: { icon: 'at-sign' },
  LinkedIn: { icon: 'briefcase-business' },
  spacedrift: { icon: 'globe', tone: 'blue' },
  PhilArchive: { icon: 'book-open', tone: 'ink' },
  Instagram: { icon: 'camera' },
}

/** The Kaggle challenge's progress, as the course record states it. Fails the build if it goes missing. */
function kaggleProgress() {
  const fact = COURSES.find((c) => c.slug === 'kaggle-notebooks')?.facts[0]
  if (!fact) throw new Error('content/truth.ts: COURSES needs the kaggle-notebooks course with its progress fact.')
  return fact
}

export default async function Elsewhere() {
  const stats = await getStats()
  const kaggle = kaggleProgress()
  const details: Record<ProfileName, Detail> = {
    GitHub: {
      handle: '@Lourdhu02',
      description: 'Lannotex, Achilles, the five tools and the courses. The meter-reading engines are under @lourdu-raju.',
      stat: `${stats.repos} repositories, ${stats.followers} followers`,
      source: SOCIAL_SOURCES.github,
      snapshot: stats.githubFallback,
    },
    PyPI: {
      handle: 'lannotex',
      description: 'The annotation app, installed with pip.',
      stat: `${stats.downloads} downloads last month`,
      source: SOCIAL_SOURCES.pypistats,
      snapshot: stats.pypiFallback,
    },
    'Hugging Face': {
      handle: 'lourdhu02',
      // Said plainly while the profile holds nothing.
      description: stats.models > 0 ? 'Models I publish.' : 'Profile. Nothing published yet.',
      // The model count is shown only once there is a model to count.
      ...(stats.models > 0
        ? {
            stat: `${stats.models} ${stats.models === 1 ? 'model' : 'models'}`,
            source: SOCIAL_SOURCES.huggingface,
            snapshot: stats.huggingfaceFallback,
          }
        : {}),
    },
    Kaggle: {
      handle: 'blourdhuraju',
      description: 'Notebooks on computer vision and tabular ML, in a 150-notebook challenge.',
      stat: `${kaggle.value} notebooks published`,
      source: kaggle.source,
    },
    X: {
      handle: '@_lourdhu',
      description: 'Short notes on inference, OCR and what I’m building.',
    },
    LinkedIn: {
      handle: '/in/lourdhu',
      description: 'Work history and longer updates.',
    },
    spacedrift: {
      handle: 'spacedrift.in',
      description: 'My ML studio: document AI and research ops.',
      stat: `${TRUTH.studio.team} people, ${TRUTH.studio.clients} clients`,
      source: TRUTH.studio.source,
    },
    PhilArchive: {
      handle: 'No Final Save',
      description: 'A preprint on identity in persistent AI agents.',
      stat: `${PREPRINT_PAGES.value} pages`,
      source: PREPRINT_PAGES.source,
    },
    Instagram: {
      handle: '@lourdu_02',
      description: 'Life outside the terminal.',
    },
  }
  const profiles = PROFILES.map((profile) => ({ ...profile, ...details[profile.name] }))
  return (
    <Main>
      <PageHead
        tone="blue"
        meta={placesLabel()}
        title={
          <h1 className="page-title display">
            Elsewhere
            <span className="red">.</span>
          </h1>
        }
        lead="Code, a Python package, notebooks, short notes and the studio."
      />
      <ul className="grid tiles-grid places">
        {profiles.map((profile) => {
          const look = LOOK[profile.name]
          return (
            <li
              key={profile.name}
              className={`card place${look.tone ? ` tone-${look.tone}` : ''}`}
              data-place={profile.name === 'GitHub' ? 'main' : undefined}
            >
              <p className="card-label">
                <Icon name={look.icon} />
                {profile.handle}
              </p>
              <h2 className="place-name display">
                <a className="card-cover" href={profile.href} rel="me noreferrer">
                  {profile.name}
                </a>
              </h2>
              <p className="place-text">{profile.description}</p>
              {profile.name === 'GitHub' ? <Tiles tone="red" cols={3} rows={1} start={1} className="place-tiles" /> : null}
              {profile.stat ? (
                <div className="caption source place-stat">
                  <span>
                    {profile.stat}
                    {profile.snapshot ? ', last verified snapshot' : ''}.
                  </span>{' '}
                  {profile.source ? <SourceLink source={profile.source} /> : null}
                </div>
              ) : null}
              <Icon name="arrow-up-right" className="card-arrow" />
            </li>
          )
        })}
      </ul>
    </Main>
  )
}
