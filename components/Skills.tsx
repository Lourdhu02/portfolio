import Link from 'next/link'
import { Icon } from '@/components/Icon'
import type { IconName } from '@/lib/icons'
import { ALL_SKILLS, HOME_SKILLS } from '@/lib/skills'

/**
 * The icon beside an area's name, here and on /skills/. Matched on the start
 * of the label, so the homepage's shorter names find the same icon.
 */
const AREA_ICONS: [string, IconName][] = [
  ['Languages', 'code-xml'],
  ['Computer vision', 'scan-line'],
  ['Inference', 'cpu'],
  ['LLMs', 'bot'],
  ['MLOps', 'server'],
  ['Applications', 'layers'],
]

export const areaIcon = (label: string): IconName =>
  AREA_ICONS.find(([start]) => label.startsWith(start))?.[1] ?? 'sparkles'

/** A short summary of what I work with: three areas, a few skills each. The rest are on /skills/. */
export function Skills() {
  return (
    <section className="skills" aria-labelledby="skills-title">
      <div className="grid block skills-head">
        <h2 className="meta" id="skills-title">
          Skills
        </h2>
      </div>
      <dl className="grid tiles-grid skills-list">
        {HOME_SKILLS.map((group, i) => (
          <div className={`card skills-group${i === 0 ? ' tone-ink' : ''}`} key={group.label}>
            <dt className="card-label">
              <Icon name={areaIcon(group.label)} />
              {group.label}
            </dt>
            <dd>
              <ul className="skills-items">
                {group.skills.map((skill) => (
                  <li key={skill.name}>{skill.name}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <div className="grid skills-more">
        <p className="body">
          <Link className="line-link" href="/skills/">
            All {ALL_SKILLS.length} skills, and where each was used
          </Link>
        </p>
      </div>
    </section>
  )
}
