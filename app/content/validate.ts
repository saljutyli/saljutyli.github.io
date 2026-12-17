import type { SiteContent } from './types'

// Checks content coming from the database before the site is built from it, and
// before the dashboard saves or publishes it. Messages are in Arabic for the dashboard.
// Only type imports here: the build script runs this file directly with Node.

const LANGS = ['ar', 'en'] as const
const SOCIAL_IDS = ['github', 'linkedin', 'x', 'whatsapp', 'email']
const CATEGORIES = ['security', 'management', 'business', 'language', 'computer']
const MAX_TEXT = 5000

type Obj = Record<string, unknown>

function isObj(v: unknown): v is Obj {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

/** A file in public/ ("images/a.webp") or an https link. Never "../", "/x" or "javascript:". */
export function isSafeAsset(v: unknown): boolean {
  if (typeof v !== 'string' || v.trim() === '') return false
  if (/^https:\/\/[^\s]+$/i.test(v)) return true
  return /^[a-z0-9][a-z0-9/_.-]*$/i.test(v) && !v.includes('..')
}

function isSafeLink(v: unknown): boolean {
  return typeof v === 'string' && /^(https:\/\/|mailto:)[^\s]+$/i.test(v)
}

class Checker {
  errors: string[] = []

  add(path: string, message: string) {
    this.errors.push(`${path}: ${message}`)
  }

  text(o: Obj, key: string, path: string, required = true) {
    const v = o[key]
    if (v === undefined && !required) return
    if (typeof v !== 'string') return this.add(`${path}.${key}`, 'نص مطلوب')
    if (required && v.trim() === '') this.add(`${path}.${key}`, 'لا يكون فاضي')
    if (v.length > MAX_TEXT) this.add(`${path}.${key}`, 'النص طويل جدًا')
  }

  localized(o: Obj, key: string, path: string, required = true) {
    const v = o[key]
    if (v === undefined && !required) return
    if (!isObj(v)) return this.add(`${path}.${key}`, 'نص بالعربي والإنجليزي مطلوب')
    for (const l of LANGS) this.text(v, l, `${path}.${key}`, true)
  }

  list(o: Obj, key: string, path: string, each: (item: Obj, path: string) => void, withIds = true) {
    const v = o[key]
    if (!Array.isArray(v)) return this.add(`${path}.${key}`, 'قائمة مطلوبة')
    const seen = new Set<string>()
    v.forEach((item, i) => {
      const p = `${path}.${key}[${i + 1}]`
      if (!isObj(item)) return this.add(p, 'عنصر غير صالح')
      if (withIds) {
        if (typeof item.id !== 'string' || item.id === '') this.add(p, 'رقم تعريف مفقود')
        else if (seen.has(item.id)) this.add(p, 'رقم التعريف مكرر')
        else seen.add(item.id)
      }
      each(item, p)
    })
  }

  /** A list of texts, each in Arabic and English. */
  localizedList(o: Obj, key: string, path: string) {
    const v = o[key]
    if (!Array.isArray(v)) return this.add(`${path}.${key}`, 'قائمة مطلوبة')
    v.forEach((item, i) => this.localized({ v: item }, 'v', `${path}.${key}[${i + 1}]`))
  }

  asset(o: Obj, key: string, path: string, required = true) {
    const v = o[key]
    if (v === undefined && !required) return
    if (!isSafeAsset(v)) this.add(`${path}.${key}`, 'رابط ملف غير صالح')
  }

  link(o: Obj, key: string, path: string, required = true) {
    const v = o[key]
    if (v === undefined && !required) return
    if (!isSafeLink(v)) this.add(`${path}.${key}`, 'الرابط لازم يبدأ بـ https:// أو mailto:')
  }
}

export type Validation = { ok: true; content: SiteContent } | { ok: false; errors: string[] }

export function validateContent(value: unknown): Validation {
  const c = new Checker()
  if (!isObj(value)) return { ok: false, errors: ['المحتوى غير صالح'] }

  const profile = value.profile
  if (!isObj(profile)) c.add('profile', 'مطلوب')
  else {
    const p = 'profile'
    for (const k of ['name', 'shortName', 'role', 'headline', 'location']) c.localized(profile, k, p)
    c.localizedList(profile, 'about', p)
    for (const k of ['email', 'phone', 'phoneDisplay']) c.text(profile, k, p)
    c.asset(profile, 'avatar', p)
    if (!isObj(profile.cv)) c.add(`${p}.cv`, 'ملفات السيرة الذاتية مطلوبة')
    else for (const l of LANGS) c.asset(profile.cv, l, `${p}.cv`)
  }

  c.list(value, 'social', 'social', (s, p) => {
    if (!SOCIAL_IDS.includes(String(s.id))) c.add(`${p}.id`, 'نوع الحساب غير معروف')
    c.link(s, 'url', p)
    c.text(s, 'handle', p)
  })

  c.list(
    value,
    'stats',
    'stats',
    (s, p) => {
      c.text(s, 'value', p)
      c.localized(s, 'label', p)
    },
    false,
  )

  c.list(value, 'skills', 'skills', (g, p) => {
    c.localized(g, 'title', p)
    if (g.kind === 'tech')
      c.list(
        g,
        'items',
        p,
        (s, sp) => {
          c.text(s, 'name', sp)
          c.asset(s, 'icon', sp)
        },
        false,
      )
    else if (g.kind === 'text') c.localizedList(g, 'items', p)
    else c.add(`${p}.kind`, 'نوع المجموعة غير معروف')
  })

  c.list(
    value,
    'languages',
    'languages',
    (l, p) => {
      c.localized(l, 'name', p)
      c.localized(l, 'level', p)
    },
    false,
  )

  c.list(value, 'projects', 'projects', (pr, p) => {
    for (const k of ['title', 'subtitle', 'summary']) c.localized(pr, k, p)
    if (!Array.isArray(pr.tags) || pr.tags.some((t) => typeof t !== 'string'))
      c.add(`${p}.tags`, 'قائمة كلمات مطلوبة')
    c.asset(pr, 'image', p, false)
    c.link(pr, 'liveUrl', p, false)
    c.link(pr, 'repoUrl', p, false)
  })

  c.list(value, 'experience', 'experience', (e, p) => {
    for (const k of ['role', 'org', 'period']) c.localized(e, k, p)
    c.localized(e, 'place', p, false)
    c.localizedList(e, 'points', p)
  })

  c.list(value, 'education', 'education', (e, p) => {
    c.localized(e, 'title', p)
    c.localized(e, 'period', p)
    c.localized(e, 'org', p, false)
    c.localized(e, 'note', p, false)
    if (e.current !== undefined && typeof e.current !== 'boolean') c.add(`${p}.current`, 'قيمة غير صالحة')
  })

  c.list(value, 'certificates', 'certificates', (ce, p) => {
    for (const k of ['title', 'issuer', 'date']) c.localized(ce, k, p)
    if (ce.hours !== undefined && (typeof ce.hours !== 'number' || ce.hours < 0))
      c.add(`${p}.hours`, 'رقم غير صالح')
    if (!CATEGORIES.includes(String(ce.category))) c.add(`${p}.category`, 'التصنيف غير معروف')
    c.asset(ce, 'image', p, false)
    c.asset(ce, 'thumb', p, false)
  })

  return c.errors.length
    ? { ok: false, errors: c.errors }
    : { ok: true, content: value as unknown as SiteContent }
}
