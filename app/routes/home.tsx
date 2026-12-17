import type { Route } from './+types/home'
import { SiteHeader } from '../components/SiteHeader'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/config'
import { messages } from '../i18n/messages'
import { absoluteUrl } from '../lib/site'
import { localeFromPath, useLocale } from '../lib/use-locale'

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location.pathname) ?? DEFAULT_LOCALE
  const t = messages[locale]
  return [
    { title: t.siteName },
    { name: 'description', content: t.underConstructionBody },
    { property: 'og:title', content: t.siteName },
    { property: 'og:description', content: t.underConstructionBody },
    { property: 'og:locale', content: locale === 'ar' ? 'ar_SA' : 'en_US' },
    { tagName: 'link', rel: 'canonical', href: absoluteUrl(`/${locale}/`) },
    ...LOCALES.map((l) => ({ tagName: 'link', rel: 'alternate', hrefLang: l, href: absoluteUrl(`/${l}/`) })),
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: absoluteUrl('/') },
  ]
}

export default function Home() {
  const { locale, t } = useLocale()

  return (
    <>
      <SiteHeader locale={locale} t={t} />
      <main id="main" className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-6xl items-center px-6 py-16">
        <section
          aria-labelledby="coming-soon"
          className="relative w-full overflow-hidden rounded-3xl border border-border bg-surface p-10 sm:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 size-72 rounded-full bg-accent/20 blur-3xl ltr:-right-24 rtl:-left-24"
          />
          <p className="text-sm font-medium text-accent">{t.siteName}</p>
          <h1 id="coming-soon" className="mt-3 text-4xl font-bold sm:text-5xl">
            {t.underConstructionTitle}
          </h1>
          <p className="mt-5 max-w-xl leading-8 text-muted">{t.underConstructionBody}</p>
        </section>
      </main>
      <footer className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-muted">
          © {new Date().getFullYear()} {t.siteName}. {t.rights}
        </p>
      </footer>
    </>
  )
}
