import { site } from '../content/site'
import { DEFAULT_LOCALE, LOCALES, type Locale } from '../i18n/config'
import { messages } from '../i18n/messages'
import { pagePath, type PageId } from '../i18n/pages'
import { absoluteUrl } from './site'
import { localeFromPath } from './use-locale'

function description(locale: Locale, page: PageId): string {
  const t = messages[locale]
  switch (page) {
    case 'home':
      return site.profile.headline[locale]
    case 'about':
      return site.profile.about[0]?.[locale] ?? site.profile.headline[locale]
    case 'skills':
      return t.skills.subtitle
    case 'projects':
      return t.projects.subtitle
    case 'experience':
      return t.experience.subtitle
    case 'certificates':
      return t.certificates.subtitle
    case 'contact':
      return t.contact.subtitle
  }
}

/** Title, description, social and language links for one page; used as a route's `meta`. */
export function pageMeta(page: PageId) {
  return ({ location }: { location: { pathname: string } }) => {
    const locale = localeFromPath(location.pathname) ?? DEFAULT_LOCALE
    const { profile } = site
    const title =
      page === 'home'
        ? `${profile.name[locale]} | ${profile.role[locale]}`
        : `${messages[locale].nav[page]} | ${profile.name[locale]}`
    const desc = description(locale, page)
    return [
      { title },
      { name: 'description', content: desc },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: desc },
      { property: 'og:locale', content: locale === 'ar' ? 'ar_SA' : 'en_US' },
      { name: 'twitter:card', content: 'summary' },
      { tagName: 'link', rel: 'canonical', href: absoluteUrl(pagePath(locale, page)) },
      ...LOCALES.map((l) => ({
        tagName: 'link',
        rel: 'alternate',
        hrefLang: l,
        href: absoluteUrl(pagePath(l, page)),
      })),
      {
        tagName: 'link',
        rel: 'alternate',
        hrefLang: 'x-default',
        href: absoluteUrl(page === 'home' ? '/' : pagePath(DEFAULT_LOCALE, page)),
      },
    ]
  }
}

/** Structured data about Sulaiman, for search engines (home page only). */
export function personJsonLd(locale: Locale) {
  const { profile, social } = site
  return {
    'script:ld+json': {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name[locale],
      jobTitle: profile.role[locale],
      email: `mailto:${profile.email}`,
      address: { '@type': 'PostalAddress', addressRegion: profile.location[locale] },
      sameAs: social.filter((s) => s.url.startsWith('https://')).map((s) => s.url),
    },
  }
}
