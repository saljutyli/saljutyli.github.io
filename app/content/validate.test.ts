import { describe, expect, it } from 'vitest'
import { seed } from './seed'
import { isSafeAsset, validateContent } from './validate'

const clone = () => structuredClone(seed) as unknown as Record<string, unknown> & typeof seed

describe('validateContent', () => {
  it('accepts the starting content', () => {
    const result = validateContent(seed)
    expect(result.ok ? [] : result.errors).toEqual([])
  })

  it('reports an empty required text', () => {
    const c = clone()
    c.profile.name.en = ' '
    const result = validateContent(c)
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.errors.join()).toContain('profile.name.en')
  })

  it('rejects unsafe links and file paths', () => {
    const c = clone()
    c.projects[0]!.liveUrl = 'javascript:alert(1)'
    c.profile.avatar = '../secret.png'
    const result = validateContent(c)
    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.join()).toContain('projects[1].liveUrl')
      expect(result.errors.join()).toContain('profile.avatar')
    }
  })

  it('rejects duplicate ids', () => {
    const c = clone()
    c.certificates[1]!.id = c.certificates[0]!.id
    expect(validateContent(c).ok).toBe(false)
  })

  it('knows safe asset paths', () => {
    expect(isSafeAsset('images/a.webp')).toBe(true)
    expect(isSafeAsset('https://x.supabase.co/storage/v1/object/public/media/a.webp')).toBe(true)
    expect(isSafeAsset('/etc/passwd')).toBe(false)
    expect(isSafeAsset('http://insecure.example/a.png')).toBe(false)
    expect(isSafeAsset('javascript:alert(1)')).toBe(false)
  })
})
