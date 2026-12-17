import { describe, expect, it } from 'vitest'
import { localeFromPath } from './use-locale'

describe('localeFromPath', () => {
  it('reads the language from the first segment', () => {
    expect(localeFromPath('/ar/')).toBe('ar')
    expect(localeFromPath('/en')).toBe('en')
    expect(localeFromPath('/en/projects')).toBe('en')
  })

  it('returns null outside the language routes', () => {
    expect(localeFromPath('/')).toBeNull()
    expect(localeFromPath('/admin')).toBeNull()
    expect(localeFromPath('/fr/')).toBeNull()
    expect(localeFromPath('/english')).toBeNull()
  })
})
