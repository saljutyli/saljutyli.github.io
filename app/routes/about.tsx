import { About } from '../components/sections/About'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('about')

export default function AboutPage() {
  const { locale, t } = useLocale()
  return <About locale={locale} t={t} asPage />
}
