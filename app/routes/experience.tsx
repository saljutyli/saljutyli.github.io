import { Experience } from '../components/sections/Experience'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('experience')

export default function ExperiencePage() {
  const { locale, t } = useLocale()
  return <Experience locale={locale} t={t} asPage />
}
