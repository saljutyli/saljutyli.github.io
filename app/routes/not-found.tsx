import { Link } from 'react-router'
import { messages } from '../i18n/messages'

// Served by the SPA fallback page; see HydrateFallback in root.tsx.
export async function clientLoader() {
  return null
}

export function meta() {
  return [{ title: '404' }, { name: 'robots', content: 'noindex' }]
}

/** Shown in both languages: this page is rendered without knowing the visitor's language. */
export default function NotFound() {
  const { ar, en } = messages
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="text-7xl font-bold text-accent">404</p>
      <div lang="ar" dir="rtl">
        <h1 className="text-2xl font-bold">{ar.notFoundTitle}</h1>
        <p className="mt-2 text-muted">{ar.notFoundBody}</p>
      </div>
      <div lang="en" dir="ltr">
        <h2 className="text-2xl font-bold">{en.notFoundTitle}</h2>
        <p className="mt-2 text-muted">{en.notFoundBody}</p>
      </div>
      <Link to="/" className="rounded-lg bg-primary px-5 py-3 font-medium text-primary-fg hover:opacity-90">
        {ar.backHome} · {en.backHome}
      </Link>
    </main>
  )
}
