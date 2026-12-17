import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { LOCALES } from '../i18n/config'
import { seed as site } from './seed'
import type { Localized } from './types'

const publicFile = (path: string) => resolve(__dirname, '../../public', path)

/** Every Localized value found anywhere in the content. */
function localizedValues(value: unknown, out: Localized[] = []): Localized[] {
  if (Array.isArray(value)) value.forEach((v) => localizedValues(v, out))
  else if (value && typeof value === 'object') {
    const keys = Object.keys(value)
    if (keys.length === LOCALES.length && LOCALES.every((l) => keys.includes(l))) out.push(value as Localized)
    else Object.values(value).forEach((v) => localizedValues(v, out))
  }
  return out
}

describe('site content', () => {
  it('has every text in both languages', () => {
    const texts = localizedValues(site)
    expect(texts.length).toBeGreaterThan(50)
    for (const text of texts)
      for (const l of LOCALES) expect(text[l].trim(), JSON.stringify(text)).not.toBe('')
  })

  it('points only to files that exist in public/', () => {
    const files = [
      site.profile.avatar,
      ...LOCALES.map((l) => site.profile.cv[l]),
      ...site.projects.flatMap((p) => (p.image ? [p.image] : [])),
      ...site.certificates.flatMap((c) => [c.image, c.thumb].filter((x): x is string => Boolean(x))),
      ...site.skills.flatMap((g) => (g.kind === 'tech' ? g.items.map((s) => `icons/tech/${s.icon}`) : [])),
    ]
    for (const f of files) expect(existsSync(publicFile(f)), f).toBe(true)
  })

  it('uses unique ids', () => {
    for (const list of [site.projects, site.experience, site.education, site.certificates]) {
      const ids = list.map((x) => x.id)
      expect(new Set(ids).size).toBe(ids.length)
    }
  })

  it('links only to https or mailto addresses', () => {
    const urls = [
      ...site.social.map((s) => s.url),
      ...site.projects.flatMap((p) => [p.liveUrl, p.repoUrl].filter((u): u is string => Boolean(u))),
    ]
    for (const u of urls) expect(u).toMatch(/^(https:\/\/|mailto:)/)
  })
})
