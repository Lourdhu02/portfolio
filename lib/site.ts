import { TRUTH } from '@/content/truth'
export const buildDate = new Date().toISOString().slice(0, 10)
/**
 * Absolute address of a page on the primary site (Netlify), for canonical links,
 * share cards, the sitemap and JSON-LD. It never carries NEXT_PUBLIC_BASE_PATH:
 * the GitHub Pages copy is a mirror, and its canonical links point here so
 * search engines index one site.
 */
export const siteAddress = (path = '/') => `${TRUTH.identity.siteUrl}${path}`
export const displayDate = (date: string) =>
  new Date(date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
export const readingTime = (content: string) =>
  Math.max(1, Math.ceil(content.replace(/<[^>]+>/g, ' ').split(/\s+/).length / 200))
