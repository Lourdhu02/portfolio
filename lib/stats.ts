import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { cache } from 'react'
import { SOCIAL_FALLBACK } from '@/content/truth'

type Fetched = {
  fetchedAt?: string
  repos?: number | null
  followers?: number | null
  models?: number | null
  downloads?: number | null
}

const isCount = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n)

/**
 * Build-only. scripts/fetch-stats.mjs fetches the counts just before `next build`
 * (and `next dev`) and writes them to .stats/social.json with the fetch date.
 * A count that could not be fetched, or a missing file, uses the last verified
 * snapshot in content/truth.ts, and its *Fallback flag says so.
 */
export const getStats = cache(async () => {
  let fetched: Fetched = {}
  try {
    fetched = JSON.parse(await readFile(join(process.cwd(), '.stats', 'social.json'), 'utf8'))
  } catch {
    // No file (the prebuild step did not run): every count is the snapshot.
  }
  const count = (n: unknown) => (isCount(n) ? n : null)
  const repos = count(fetched.repos)
  const followers = count(fetched.followers)
  const models = count(fetched.models)
  const downloads = count(fetched.downloads)
  const github = repos !== null && followers !== null
  return {
    repos: github ? repos : SOCIAL_FALLBACK.repos,
    followers: github ? followers : SOCIAL_FALLBACK.followers,
    models: models ?? SOCIAL_FALLBACK.models,
    downloads: downloads ?? SOCIAL_FALLBACK.downloads,
    /** Day the live counts were fetched (YYYY-MM-DD), or null when every count is the snapshot. */
    fetchedOn: typeof fetched.fetchedAt === 'string' ? fetched.fetchedAt.slice(0, 10) : null,
    githubFallback: !github,
    huggingfaceFallback: models === null,
    pypiFallback: downloads === null,
  }
})
