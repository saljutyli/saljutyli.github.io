import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { seed } from '../content/seed'
import type { SiteContent } from '../content/types'
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabase-config'

export interface VersionInfo {
  id: number
  note: string | null
  publishedAt: string
}

export interface PublishResult {
  version: number
  /** False when the version was saved but the site rebuild could not be started. */
  deployed: boolean
  error?: string
}

/** Everything the dashboard needs from the server once the admin is signed in. */
export interface Backend {
  /** The saved draft, or null when there is none yet. */
  loadDraft(): Promise<SiteContent | null>
  saveDraft(content: SiteContent): Promise<void>
  listVersions(): Promise<VersionInfo[]>
  loadVersion(id: number): Promise<SiteContent>
  publish(note: string): Promise<PublishResult>
  /** Uploads a file and returns its public https link. */
  upload(file: Blob, folder: string, extension: string): Promise<string>
}

const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined) || SUPABASE_URL
const key = (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) || SUPABASE_PUBLISHABLE_KEY

/** True when the Supabase settings are known (app/lib/supabase-config.ts). */
export const isConfigured = Boolean(url && key)

let client: SupabaseClient | null = null

export function getSupabase(): SupabaseClient {
  if (!url || !key) throw new Error('Supabase is not configured')
  client ??= createClient(url, key, { auth: { persistSession: true, storageKey: 'portfolio-admin' } })
  return client
}

function fail(error: { message: string } | null): void {
  if (error) throw new Error(error.message)
}

function randomName(extension: string): string {
  const id = crypto.randomUUID().replace(/-/g, '').slice(0, 12)
  return `${Date.now()}-${id}.${extension}`
}

export function supabaseBackend(sb: SupabaseClient): Backend {
  return {
    async loadDraft() {
      const { data, error } = await sb.from('content_draft').select('content').eq('id', 1).maybeSingle()
      fail(error)
      return (data?.content as SiteContent | undefined) ?? null
    },
    async saveDraft(content) {
      const { error } = await sb
        .from('content_draft')
        .upsert({ id: 1, content, updated_at: new Date().toISOString() })
      fail(error)
    },
    async listVersions() {
      const { data, error } = await sb
        .from('content_versions')
        .select('id, note, published_at')
        .order('id', { ascending: false })
        .limit(100)
      fail(error)
      return (data ?? []).map((v) => ({
        id: v.id as number,
        note: v.note as string | null,
        publishedAt: v.published_at as string,
      }))
    },
    async loadVersion(id) {
      const { data, error } = await sb.from('content_versions').select('content').eq('id', id).single()
      fail(error)
      if (!data) throw new Error(`version ${id} was not found`)
      return data.content as SiteContent
    },
    async publish(note) {
      const { data, error } = await sb.functions.invoke<PublishResult>('publish', { body: { note } })
      fail(error)
      if (!data) throw new Error('no answer from the publish function')
      return data
    },
    async upload(file, folder, extension) {
      const path = `${folder}/${randomName(extension)}`
      const { error } = await sb.storage
        .from('media')
        .upload(path, file, { contentType: file.type || undefined, cacheControl: '31536000', upsert: false })
      fail(error)
      return sb.storage.from('media').getPublicUrl(path).data.publicUrl
    },
  }
}

/**
 * Local development only (`npm run dev`, then /admin?demo): no sign-in, nothing is
 * sent anywhere, the draft lives in memory. Never part of the published site.
 */
export function demoBackend(): Backend {
  let draft: SiteContent | null = null
  const versions: { info: VersionInfo; content: SiteContent }[] = []
  const wait = () => new Promise((r) => setTimeout(r, 300))
  return {
    async loadDraft() {
      await wait()
      return draft
    },
    async saveDraft(content) {
      await wait()
      draft = structuredClone(content)
    },
    async listVersions() {
      return versions.map((v) => v.info).reverse()
    },
    async loadVersion(id) {
      const found = versions.find((v) => v.info.id === id)
      return structuredClone(found?.content ?? seed)
    },
    async publish(note) {
      await wait()
      const id = versions.length + 1
      versions.push({
        info: { id, note: note || null, publishedAt: new Date().toISOString() },
        content: structuredClone(draft ?? seed),
      })
      return { version: id, deployed: false, error: 'demo' }
    },
    async upload(file) {
      await wait()
      return URL.createObjectURL(file)
    },
  }
}
