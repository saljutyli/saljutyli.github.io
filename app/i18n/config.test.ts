import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCALE, dirOf, isLocale, otherLocale, pickLocale } from './config'

describe('isLocale', () => {
  it('accepts supported locales only', () => {
    expect(isLocale('ar')).toBe(true)
    expect(isLocale('en')).toBe(true)
    expect(isLocale('fr')).toBe(false)
    expect(isLocale('AR')).toBe(false)
    expect(isLocale(undefined)).toBe(false)
  })
})

describe('dirOf / otherLocale', () => {
  it('maps Arabic to RTL and English to LTR', () => {
    expect(dirOf('ar')).toBe('rtl')
    expect(dirOf('en')).toBe('ltr')
  })

  it('switches between the two locales', () => {
    expect(otherLocale('ar')).toBe('en')
    expect(otherLocale('en')).toBe('ar')
  })
})

describe('pickLocale', () => {
  it('prefers the saved choice', () => {
    expect(pickLocale('en', ['ar-SA'])).toBe('en')
  })

  it('ignores an invalid saved value and uses the browser language', () => {
    expect(pickLocale('xx', ['en-US', 'ar'])).toBe('en')
    expect(pickLocale(null, ['ar-SA', 'en'])).toBe('ar')
  })

  it('skips unsupported browser languages', () => {
    expect(pickLocale(null, ['fr-FR', 'en-GB'])).toBe('en')
  })

  it('falls back to the default locale', () => {
    expect(pickLocale(undefined, [])).toBe(DEFAULT_LOCALE)
    expect(pickLocale(undefined, ['de', 'fr'])).toBe(DEFAULT_LOCALE)
  })
})
