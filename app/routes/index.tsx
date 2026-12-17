import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY, pickLocale } from '../i18n/config'
import { messages } from '../i18n/messages'
import { absoluteUrl } from '../lib/site'

export function meta() {
  return [
    { title: `${messages.ar.siteName} | ${messages.en.siteName}` },
    { tagName: 'link', rel: 'canonical', href: absoluteUrl(`/${DEFAULT_LOCALE}/`) },
  ]
}

/** Sends the visitor to their language. The links are a fallback without JavaScript. */
export default function Index() {
  const navigate = useNavigate()

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = localStorage.getItem(LOCALE_STORAGE_KEY)
    } catch {
      // Storage blocked: fall back to the browser language.
    }
    const locale = pickLocale(saved, navigator.languages ?? [navigator.language])
    navigate(`/${locale}/${window.location.hash}`, { replace: true })
  }, [navigate])

  return (
    <main className="flex min-h-screen items-center justify-center gap-4 p-6">
      <Link to="/ar/" lang="ar" className="rounded-lg border border-border px-5 py-3 hover:bg-surface">
        العربية
      </Link>
      <Link to="/en/" lang="en" className="rounded-lg border border-border px-5 py-3 hover:bg-surface">
        English
      </Link>
    </main>
  )
}
