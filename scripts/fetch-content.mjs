// Runs before the build: gets the latest version published from the dashboard and
// writes it to app/content/published.json, which the site is then built from.
// Uploaded images and files are copied into public/media/, so the live site never
// loads anything from Supabase (it keeps working even if Supabase is paused).
//
// Supabase settings come from app/lib/supabase-config.ts (public by design);
// SUPABASE_URL / SUPABASE_ANON_KEY override them. Before the first publish, or with
// SKIP_SUPABASE=1, the starting content in app/content/seed.ts is used.
import { createHash } from 'node:crypto'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { validateContent } from '../app/content/validate.ts'
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../app/lib/supabase-config.ts'

const OUT = 'app/content/published.json'
const MEDIA_DIR = 'public/media'
const EXTENSIONS = new Set(['.webp', '.png', '.jpg', '.jpeg', '.pdf'])

const skip = process.env.SKIP_SUPABASE === '1'
const url = skip
  ? ''
  : (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || SUPABASE_URL).replace(/\/+$/, '')
const key = skip
  ? ''
  : process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || SUPABASE_PUBLISHABLE_KEY

// Never build from a stale copy.
await rm(OUT, { force: true })
await rm(MEDIA_DIR, { recursive: true, force: true })

if (!url || !key) {
  console.log('fetch-content: Supabase is not configured; using the starting content (seed.ts).')
  process.exit(0)
}

const res = await fetch(`${url}/rest/v1/content_versions?select=id,content&order=id.desc&limit=1`, {
  headers: { apikey: key, Accept: 'application/json' },
})
if (!res.ok) {
  // Failing here keeps the current live site instead of deploying old content.
  console.error(`fetch-content: Supabase answered ${res.status} ${res.statusText}`)
  process.exit(1)
}
const rows = await res.json()
if (!Array.isArray(rows) || rows.length === 0) {
  console.log('fetch-content: nothing published yet; using the starting content (seed.ts).')
  process.exit(0)
}

const { id, content } = rows[0]
const result = validateContent(content)
if (!result.ok) {
  console.error(`fetch-content: published version ${id} is not valid:\n- ${result.errors.join('\n- ')}`)
  process.exit(1)
}

const storagePrefix = `${url}/storage/v1/object/public/`
const copied = new Map()

async function copyFile(link) {
  if (!copied.has(link)) {
    const ext = extname(new URL(link).pathname).toLowerCase()
    if (!EXTENSIONS.has(ext)) throw new Error(`unexpected file type: ${link}`)
    const r = await fetch(link)
    if (!r.ok) throw new Error(`could not download ${link}: ${r.status}`)
    const data = Buffer.from(await r.arrayBuffer())
    const name = `${createHash('sha256').update(data).digest('hex').slice(0, 16)}${ext}`
    await mkdir(MEDIA_DIR, { recursive: true })
    await writeFile(join(MEDIA_DIR, name), data)
    copied.set(link, `media/${name}`)
  }
  return copied.get(link)
}

/** Replaces every uploaded-file link in the content with its local copy. */
async function localize(value) {
  if (typeof value === 'string') return value.startsWith(storagePrefix) ? copyFile(value) : value
  if (Array.isArray(value)) return Promise.all(value.map(localize))
  if (value && typeof value === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(value)) out[k] = await localize(v)
    return out
  }
  return value
}

try {
  const local = await localize(result.content)
  await writeFile(OUT, `${JSON.stringify(local, null, 2)}\n`)
  console.log(`fetch-content: building from published version ${id} (${copied.size} files copied).`)
} catch (error) {
  console.error(`fetch-content: ${error instanceof Error ? error.message : error}`)
  process.exit(1)
}
