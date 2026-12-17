import { describe, expect, it } from 'vitest'
import { buildMailto } from './mailto'

describe('buildMailto', () => {
  it('puts the subject and a signed message in the link, encoded', () => {
    const url = buildMailto('me@example.com', {
      name: ' Sara ',
      email: 'sara@example.com',
      subject: 'Job & offer',
      message: 'مرحبا',
    })
    expect(url.startsWith('mailto:me@example.com?subject=Job%20%26%20offer&body=')).toBe(true)
    const body = decodeURIComponent(url.split('&body=')[1] ?? '')
    expect(body).toBe('مرحبا\n\n— Sara <sara@example.com>')
  })
})
