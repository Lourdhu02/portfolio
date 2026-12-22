import type { ComponentType } from 'react'
import { project as find } from '@/content/projects'
import { AchillesArt, achillesTitle } from './art/AchillesArt'
import { EchomeArt, echomeTitle } from './art/EchomeArt'
import { FinSentinelArt, finSentinelTitle } from './art/FinSentinelArt'
import { LannotexArt, lannotexTitle } from './art/LannotexArt'
import { MeterOcrArt, meterOcrTitle } from './art/MeterOcrArt'
import { NoFinalSaveArt, noFinalSaveTitle } from './art/NoFinalSaveArt'
import { SvtrArt, svtrTitle } from './art/SvtrArt'

/*
 * One illustration per project, drawn in the hero's language (flat tiles,
 * 2–3 px ink strokes, uppercase labels) and coloured to sit on the project's
 * own tone card (content/projects.ts `tone`). The background is transparent.
 * Each is a diagram of what the project does, and claims no number that is
 * not in content/truth.ts. Resting styles are the finished drawing; art.css
 * plays a short entrance as the card scrolls into view.
 */

const ART: Record<string, { Art: ComponentType; title: string }> = {
  'meter-ocr': { Art: MeterOcrArt, title: meterOcrTitle },
  lannotex: { Art: LannotexArt, title: lannotexTitle },
  svtr: { Art: SvtrArt, title: svtrTitle },
  achilles: { Art: AchillesArt, title: achillesTitle },
  finsentinel: { Art: FinSentinelArt, title: finSentinelTitle },
  echome: { Art: EchomeArt, title: echomeTitle },
  'no-final-save': { Art: NoFinalSaveArt, title: noFinalSaveTitle },
}

export function ProjectArt({ slug, className = '' }: { slug: string; className?: string }) {
  const art = ART[slug]
  if (!find(slug) || !art) throw new Error(`ProjectArt: no illustration for the slug "${slug}".`)
  const { Art, title } = art
  const titleId = `art-${slug}-title`
  return (
    <svg
      className={`project-art project-art-${slug} ${className}`.trim()}
      viewBox="0 0 640 400"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{title}</title>
      <Art />
    </svg>
  )
}
