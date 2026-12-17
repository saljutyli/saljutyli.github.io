import type { Route } from './+types/home'
import { Explore } from '../components/sections/Explore'
import { Hero } from '../components/sections/Hero'
import { DEFAULT_LOCALE } from '../i18n/config'
import { pageMeta, personJsonLd } from '../lib/meta'
import { localeFromPath, useLocale } from '../lib/use-locale'

export function meta(args: Route.MetaArgs) {
  const locale = localeFromPath(args.location.pathname) ?? DEFAULT_LOCALE
  return [...pageMeta('home')(args), personJsonLd(locale)]
}

export default function Home() {
  const { locale, t } = useLocale()
  return (
    <>
      <Hero locale={locale} t={t} />
      <Explore locale={locale} t={t} />
    </>
  )
}
