import { describe, expect, it } from 'vitest'
import { pageFromPath, pagePath, switchLocalePath } from './pages'

describe('pages', () => {
  it('builds paths with a trailing slash', () => {
    expect(pagePath('ar', 'home')).toBe('/ar/')
    expect(pagePath('en', 'projects')).toBe('/en/projects/')
  })

  it('reads the page from a path', () => {
    expect(pageFromPath('/ar/')).toBe('home')
    expect(pageFromPath('/ar')).toBe('home')
    expect(pageFromPath('/en/certificates/')).toBe('certificates')
    expect(pageFromPath('/en/certificates')).toBe('certificates')
    expect(pageFromPath('/en/home/')).toBeNull()
    expect(pageFromPath('/en/nope/')).toBeNull()
    expect(pageFromPath('/fr/about/')).toBeNull()
  })

  it('switches language on the same page', () => {
    expect(switchLocalePath('/ar/projects/', '', 'en')).toBe('/en/projects/')
    expect(switchLocalePath('/en/', '#x', 'ar')).toBe('/ar/#x')
    expect(switchLocalePath('/admin', '', 'ar')).toBe('/ar/')
  })
})
