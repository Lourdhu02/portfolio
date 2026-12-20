import type { Metadata } from 'next'
import { TRUTH } from '@/content/truth'
import { OG_SIZE } from './og-size'
import { withBase } from './path'
import { siteAddress } from './site'

type Page = {
  title: string
  description: string
  /** Path of the page, with its trailing slash. */
  path: string
  /** Name of the share image in /og, without the extension. */
  image?: string
  /** Publication date, for a note. */
  published?: string
}

/** Canonical address, share card and share image for one page. */
export function pageMeta({ title, description, path, image = 'site', published }: Page): Metadata {
  const url = siteAddress(path)
  const images = [{ url: withBase(`/og/${image}.png`), ...OG_SIZE, alt: title }]
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: published ? 'article' : 'website',
      siteName: TRUTH.identity.name,
      title,
      description,
      url,
      images,
      ...(published ? { publishedTime: published, authors: [TRUTH.identity.name] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}
