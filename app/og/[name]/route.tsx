import { posts } from '#velite'
import { PROJECTS } from '@/content/projects'
import { TRUTH } from '@/content/truth'
import { card, type Card } from '@/lib/og'
import { displayDate } from '@/lib/site'

/** One share image for the site, one per project and one per note, written as PNG files at build. */
const cards: Record<string, Card> = {
  site: { kind: 'site', line: TRUTH.identity.line },
  ...Object.fromEntries(
    PROJECTS.map((p): [string, Card] => [
      `work-${p.slug}`,
      { kind: 'page', section: 'Work', title: p.title, value: p.headline.value, label: p.headline.label },
    ]),
  ),
  ...Object.fromEntries(
    posts
      .filter((p) => !p.draft)
      .map((p): [string, Card] => [
        `writing-${p.slug}`,
        { kind: 'page', section: 'Writing', title: p.title, label: displayDate(p.date) },
      ]),
  ),
}

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(cards).map((key) => ({ name: `${key}.png` }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const spec = cards[name.replace(/\.png$/, '')]
  if (!spec) return new Response('Not found', { status: 404 })
  return card(spec)
}
