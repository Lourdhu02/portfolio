import { PROJECTS, type Project } from '@/content/projects'
import { SKILLS, TRUTH, type Company, type Skill } from '@/content/truth'

export type Role = (typeof TRUTH.career)[number]

/** A skill with its project slugs and companies resolved to the records they name. */
export type ResolvedSkill = Skill & { usedIn: Project[]; roleList: Role[] }

export type SkillArea = { label: string; id: string; skills: ResolvedSkill[] }

const order = new Map(PROJECTS.map((p, i) => [p.slug, i]))

/** A slug that names no project fails the build, so a renamed project cannot leave a dead link. */
function projectFor(slug: string): Project {
  const found = PROJECTS.find((p) => p.slug === slug)
  if (!found) throw new Error(`content/truth.ts: a skill names project "${slug}", which content/projects.ts does not have`)
  return found
}

function roleFor(company: Company): Role {
  const found = TRUTH.career.find((job) => job.company === company)
  if (!found) throw new Error(`content/truth.ts: a skill names role at "${company}", which TRUTH.career does not have`)
  return found
}

const slugify = (label: string) =>
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** "Sujanix Private Limited" → "Sujanix": the name a role goes by in a list. */
export const companyName = (role: Role) => role.company.replace(/\s+Private Limited$/, '')

/** The skill groups with every use resolved, projects in work-index order. */
export const SKILL_AREAS: SkillArea[] = SKILLS.map((group) => ({
  label: group.label,
  id: slugify(group.label),
  skills: group.skills.map((skill) => ({
    ...skill,
    usedIn: [...(skill.projects ?? [])]
      .sort((a, b) => (order.get(a) ?? 0) - (order.get(b) ?? 0))
      .map(projectFor),
    roleList: (skill.roles ?? []).map(roleFor),
  })),
}))

export const ALL_SKILLS: ResolvedSkill[] = SKILL_AREAS.flatMap((area) => area.skills)

/** Projects at least one skill names, in work-index order. */
export const SKILL_PROJECTS: Project[] = PROJECTS.filter((p) =>
  ALL_SKILLS.some((skill) => skill.usedIn.includes(p)),
)

/** Roles at least one skill names, in career order. */
export const SKILL_ROLES: Role[] = TRUTH.career.filter((job) =>
  ALL_SKILLS.some((skill) => skill.roleList.includes(job)),
)

/** Skills no project or role names: listed on the résumé only. */
export const isResumeOnly = (skill: ResolvedSkill) => skill.usedIn.length === 0 && skill.roleList.length === 0

/**
 * The short version on the homepage: three areas, a few skills each, every
 * one shown by a project. Names must match SKILLS exactly, or the build fails.
 */
const HOME_PICK: { label: string; names: string[] }[] = [
  {
    label: 'Inference and serving',
    names: ['TensorRT FP16', 'Triton Inference Server', 'ONNX Runtime', 'CUDA', 'Triton kernels'],
  },
  {
    label: 'Computer vision and OCR',
    names: ['PyTorch', 'YOLO (OBB)', 'SVTRv2 with CTC', 'MobileViTv2'],
  },
  {
    label: 'LLMs and agents',
    names: ['LangGraph', 'Ollama', 'RAG with hybrid BM25 and dense retrieval', 'Qdrant', 'LoRA, DPO and GRPO'],
  },
]

export const HOME_SKILLS: { label: string; skills: ResolvedSkill[] }[] = HOME_PICK.map((group) => ({
  label: group.label,
  skills: group.names.map((name) => {
    const found = ALL_SKILLS.find((skill) => skill.name === name)
    if (!found) throw new Error(`lib/skills.ts: the homepage lists skill "${name}", which content/truth.ts does not have`)
    return found
  }),
}))
