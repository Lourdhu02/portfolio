import type { MetadataRoute } from 'next'
import { posts } from '#velite'
import { PROJECTS } from '@/content/projects'
import { buildDate, siteAddress } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '/',
    '/work/',
    ...PROJECTS.map((p) => `/work/${p.slug}/`),
    '/skills/',
    '/writing/',
    ...posts.filter((p) => !p.draft).map((p) => `/writing/${p.slug}/`),
    '/about/',
    '/elsewhere/',
    '/now/',
  ].map((path) => ({ url: siteAddress(path), lastModified: buildDate }))
}
