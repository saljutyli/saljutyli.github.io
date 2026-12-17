import type { Route } from './+types/home'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { About } from '../components/sections/About'
import { Certificates } from '../components/sections/Certificates'
import { Contact } from '../components/sections/Contact'
import { Experience } from '../components/sections/Experience'
import { Hero } from '../components/sections/Hero'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { site } from '../content/site'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/config'
import { absoluteUrl } from '../lib/site'
import { localeFromPath, useLocale } from '../lib/use-locale'

export function meta({ location }: Route.MetaArgs) {
  const locale = localeFromPath(location.pathname) ?? DEFAULT_LOCALE
  const { profile } = site
  const title = `${profile.name[locale]} | ${profile.role[locale]}`
  const description = profile.headline[locale]
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:locale', content: locale === 'ar' ? 'ar_SA' : 'en_US' },
    { name: 'twitter:card', content: 'summary' },
    { tagName: 'link', rel: 'canonical', href: absoluteUrl(`/${locale}/`) },
    ...LOCALES.map((l) => ({ tagName: 'link', rel: 'alternate', hrefLang: l, href: absoluteUrl(`/${l}/`) })),
    { tagName: 'link', rel: 'alternate', hrefLang: 'x-default', href: absoluteUrl('/') },
    {
      'script:ld+json': {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name[locale],
        jobTitle: profile.role[locale],
        email: `mailto:${profile.email}`,
        address: { '@type': 'PostalAddress', addressRegion: profile.location[locale] },
        sameAs: site.social.filter((s) => s.url.startsWith('https://')).map((s) => s.url),
      },
    },
  ]
}

export default function Home() {
  const { locale, t } = useLocale()

  return (
    <>
      <SiteHeader locale={locale} t={t} />
      <main id="main">
        <Hero locale={locale} t={t} />
        <About locale={locale} t={t} />
        <Skills locale={locale} t={t} />
        <Projects locale={locale} t={t} />
        <Experience locale={locale} t={t} />
        <Certificates locale={locale} t={t} />
        <Contact locale={locale} t={t} />
      </main>
      <SiteFooter locale={locale} t={t} />
    </>
  )
}
