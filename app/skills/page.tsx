import Link from 'next/link'
import type { Metadata } from 'next'
import { TRUTH } from '@/content/truth'
import { PageHead } from '@/components/Page'
import {
  ALL_SKILLS,
  SKILL_AREAS,
  SKILL_PROJECTS,
  SKILL_ROLES,
  companyName,
  isResumeOnly,
} from '@/lib/skills'
import { pageMeta } from '@/lib/meta'
import { withBase } from '@/lib/path'
import { Main } from '@/components/Main'
import { Icon } from '@/components/Icon'
import { areaIcon } from '@/components/Skills'

export const metadata: Metadata = pageMeta({
  title: 'Skills',
  description:
    'The tools Lourdu Raju works with, grouped by area, each linked to the projects and the role where it was used.',
  path: '/skills/',
})

/**
 * Skills, two ways. By area: every skill, with the projects and the role that
 * used it; skills only the résumé names are listed in grey. By project: a
 * table of which project or role used which skill. Every count is computed
 * from content/truth.ts; there are no levels and no ratings.
 */
export default function Skills() {
  const resumeOnly = ALL_SKILLS.filter(isResumeOnly)
  // The table shows every skill a project or a role shows; the résumé-only ones are under By area.
  const matrix = SKILL_AREAS.map((area) => ({
    ...area,
    skills: area.skills.filter((skill) => !isResumeOnly(skill)),
  })).filter((area) => area.skills.length > 0)
  const shown = ALL_SKILLS.length - resumeOnly.length
  const columns = SKILL_PROJECTS.length + SKILL_ROLES.length
  const stats = [
    { label: 'Skills', value: ALL_SKILLS.length },
    { label: 'Areas', value: SKILL_AREAS.length },
    { label: 'Shown in a project or at work', value: shown },
    { label: 'Projects they are drawn from', value: SKILL_PROJECTS.length },
  ]
  return (
    <Main>
      <PageHead
        tone="ink"
        meta={`${ALL_SKILLS.length} skills in ${SKILL_AREAS.length} areas`}
        title={
          <h1 className="page-title display">
            Skills
            <span className="red">.</span>
          </h1>
        }
        lead="What I work with, and the projects and the role where each one was used."
      />

      <section className="grid block" aria-labelledby="skills-glance-title">
        <h2 className="meta" id="skills-glance-title">
          At a glance
        </h2>
        <div className="body">
          <dl className="skills-stats">
            {stats.map((stat, i) => (
              <div key={stat.label} className={`card skills-stat${['', ' tone-red', '', ' tone-blue'][i] ?? ''}`}>
                <dt className="caption">{stat.label}</dt>
                <dd className="display">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <p className="caption skills-stats-note">
            A project or role is named only where its stack, its write-up or the{' '}
            <a href={withBase(TRUTH.identity.links.resume)}>résumé</a> names the skill. The other{' '}
            {resumeOnly.length} are on the résumé with nothing here to show them yet, and are set in
            grey. No levels, no ratings.
          </p>
          {SKILL_ROLES.map((job) => (
            <p key={job.company} className="caption skills-stats-note skills-role-note">
              “At {companyName(job)}” means the résumé names the skill for my role there: {job.role},{' '}
              {job.period}.
            </p>
          ))}
          <nav className="skills-jump" aria-label="On this page">
            <a className="line-link" href="#by-area">
              By area
            </a>
            <a className="line-link" href="#by-project">
              By project
            </a>
          </nav>
        </div>
      </section>

      <section id="by-area" aria-labelledby="by-area-title">
        <div className="grid block skills-part">
          <h2 className="meta" id="by-area-title">
            By area
          </h2>
          <p className="body measure-p">
            Each skill with the projects that used it and, where the résumé names it, the role.
          </p>
        </div>
        <div className="grid tiles-grid skills-areas">
          {SKILL_AREAS.map((area) => {
            const used = area.skills.filter((skill) => !isResumeOnly(skill))
            const quiet = area.skills.filter(isResumeOnly)
            return (
              <section key={area.id} className="card skills-area" aria-labelledby={`area-${area.id}`}>
                <h3 className="card-label skills-area-name" id={`area-${area.id}`}>
                  <Icon name={areaIcon(area.label)} />
                  {area.label}
                </h3>
                <ul className="skills-rows">
                  {used.map((skill) => (
                    <li key={skill.name} className="skills-row">
                      <p className="skills-name">{skill.name}</p>
                      <div className="skills-uses">
                        <p>
                          <span className="sr-only">Used in </span>
                          {skill.usedIn.map((p, i) => (
                            <span key={p.slug}>
                              {i > 0 ? ', ' : null}
                              <Link href={`/work/${p.slug}/`}>{p.title}</Link>
                            </span>
                          ))}
                          {skill.roleList.map((job, i) => (
                            <span key={job.company} className="skills-role">
                              {skill.usedIn.length > 0 || i > 0 ? ', ' : null}
                              {skill.usedIn.length > 0 || i > 0 ? 'at' : 'At'} {companyName(job)}
                            </span>
                          ))}
                        </p>
                        {skill.note ? <p className="caption">{skill.note}</p> : null}
                      </div>
                    </li>
                  ))}
                  {quiet.length > 0 ? (
                    <li className="skills-row skills-row-quiet">
                      <p className="caption">On the résumé only</p>
                      <p className="skills-quiet">{quiet.map((skill) => skill.name).join(', ')}</p>
                    </li>
                  ) : null}
                </ul>
              </section>
            )
          })}
        </div>
      </section>

      <section id="by-project" aria-labelledby="by-project-title">
        <div className="grid block skills-part">
          <h2 className="meta" id="by-project-title">
            By project
          </h2>
          <p className="body measure-p">
            Which project, or the role at work, used which skill: a mark means it did. The{' '}
            {resumeOnly.length} skills on the résumé only are left out; they are in grey under{' '}
            <a href="#by-area">By area</a>.
          </p>
        </div>
        <div className="grid">
          <div className="full card skills-matrix-card">
            <p className="caption skills-scroll-hint">
              Scroll sideways for every project <span aria-hidden="true">→</span>
            </p>
            <div
              className="table-scroll skills-matrix-scroll"
              tabIndex={0}
              role="region"
              aria-label="Skills by project"
            >
              <table className="skills-matrix">
                <caption className="caption results-caption">
                  {shown} skills across {SKILL_PROJECTS.length} projects and {SKILL_ROLES.length}{' '}
                  {SKILL_ROLES.length === 1 ? 'role' : 'roles'}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Skill</th>
                    {SKILL_PROJECTS.map((p) => (
                      <th scope="col" key={p.slug}>
                        <Link href={`/work/${p.slug}/`}>{p.title}</Link>
                      </th>
                    ))}
                    {SKILL_ROLES.map((job) => (
                      <th scope="col" key={job.company}>
                        At {companyName(job)}
                      </th>
                    ))}
                  </tr>
                </thead>
                {matrix.map((area) => (
                  <tbody key={area.id}>
                    <tr className="skills-matrix-area">
                      <th scope="rowgroup" colSpan={columns + 1}>
                        <span>{area.label}</span>
                      </th>
                    </tr>
                    {area.skills.map((skill) => (
                      <tr key={skill.name}>
                        <th scope="row">{skill.name}</th>
                        {[
                          ...SKILL_PROJECTS.map((p) => ({ key: p.slug, used: skill.usedIn.includes(p) })),
                          ...SKILL_ROLES.map((job) => ({ key: job.company, used: skill.roleList.includes(job) })),
                        ].map((cell) => (
                          <td key={cell.key}>
                            {cell.used ? (
                              <>
                                <span className="skills-mark" aria-hidden="true" />
                                <span className="sr-only">Used</span>
                              </>
                            ) : null}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </div>
        </div>
      </section>
    </Main>
  )
}
