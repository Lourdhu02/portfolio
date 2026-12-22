// Fetches the public counts the site shows (GitHub repositories and followers,
// Hugging Face models, Lannotex downloads) once, before `next build` or `next dev`,
// and writes them with the date they were fetched to .stats/social.json (git-ignored).
// lib/stats.ts reads that file. A source that fails or times out is written as null,
// and the site shows the last verified snapshot from content/truth.ts for it.
// Never fails the build: offline, every source is simply null.
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const OUT_DIR = join(process.cwd(), '.stats')
const OUT = join(OUT_DIR, 'social.json')
const TIMEOUT_MS = 5000

async function getJson(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: { 'User-Agent': 'lourdhu-portfolio', Accept: 'application/json' },
  })
  if (!response.ok) throw new Error(`${url}: ${response.status}`)
  return response.json()
}

const [github, huggingface, pypistats] = await Promise.allSettled([
  getJson('https://api.github.com/users/Lourdhu02'),
  getJson('https://huggingface.co/api/models?author=lourdhu02'),
  getJson('https://pypistats.org/api/packages/lannotex/recent'),
])

const value = (result) => (result.status === 'fulfilled' ? result.value : null)
const g = value(github)
const h = value(huggingface)
const p = value(pypistats)
const number = (n) => (typeof n === 'number' && Number.isFinite(n) ? n : null)

const stats = {
  fetchedAt: new Date().toISOString(),
  repos: number(g?.public_repos),
  followers: number(g?.followers),
  models: Array.isArray(h) ? h.length : null,
  downloads: number(p?.data?.last_month),
}

mkdirSync(OUT_DIR, { recursive: true })
writeFileSync(OUT, JSON.stringify(stats, null, 2) + '\n')

for (const [name, result] of Object.entries({ github, huggingface, pypistats })) {
  if (result.status === 'rejected') console.warn(`fetch-stats: ${name} failed (${result.reason?.message ?? result.reason}), using the snapshot`)
}
console.log(`fetch-stats: wrote ${OUT}`)
