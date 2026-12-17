import { useState, type ComponentType } from 'react'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { About } from '../components/sections/About'
import { Certificates } from '../components/sections/Certificates'
import { Contact } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Explore } from '../components/sections/Explore'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import type { SectionProps } from '../components/sections/types'
import { SiteProvider } from '../content/context'
import type { SiteContent } from '../content/types'
import { dirOf, LOCALES, type Locale } from '../i18n/config'
import { messages } from '../i18n/messages'
import { PAGES, type PageId } from '../i18n/pages'
import { input } from './ui'

const PAGE_VIEWS: Record<Exclude<PageId, 'home'>, ComponentType<SectionProps>> = {
  about: About,
  skills: Skills,
  projects: Projects,
  experience: Experience,
  certificates: Certificates,
  contact: Contact,
}

/** Shows the draft with the real site components, before it is published. */
export function Preview({ content }: { content: SiteContent }) {
  const [locale, setLocale] = useState<Locale>('ar')
  const [page, setPage] = useState<PageId>('home')
  const t = messages[locale]
  const View = page === 'home' ? null : PAGE_VIEWS[page]

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={page}
          onChange={(e) => setPage(e.target.value as PageId)}
          className={`${input} max-w-48`}
          aria-label="الصفحة"
        >
          {PAGES.map((p) => (
            <option key={p} value={p}>
              {messages.ar.nav[p]}
            </option>
          ))}
        </select>
        <div
          className="inline-flex rounded-lg border border-border p-0.5"
          role="group"
          aria-label="لغة المعاينة"
        >
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLocale(l)}
              aria-pressed={locale === l}
              className={`rounded-md px-3 py-1.5 text-sm ${locale === l ? 'bg-accent/15 font-semibold text-accent' : 'text-muted'}`}
            >
              {l === 'ar' ? 'عربي' : 'English'}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted">الروابط معطلة داخل المعاينة.</p>
      </div>

      <div
        lang={locale}
        dir={dirOf(locale)}
        // Links would leave the dashboard; the preview is for looking only.
        onClickCapture={(e) => {
          if ((e.target as HTMLElement).closest('a')) e.preventDefault()
        }}
        className="max-h-[75vh] overflow-auto rounded-2xl border border-border bg-bg"
      >
        <SiteProvider value={content}>
          <SiteHeader locale={locale} t={t} />
          {View ? (
            <View locale={locale} t={t} asPage />
          ) : (
            <>
              <Hero locale={locale} t={t} />
              <Explore locale={locale} t={t} />
            </>
          )}
          <SiteFooter locale={locale} t={t} />
        </SiteProvider>
      </div>
    </div>
  )
}
