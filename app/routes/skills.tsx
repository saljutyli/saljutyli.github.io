import { Skills } from '../components/sections/Skills'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('skills')

export default function SkillsPage() {
  const { locale, t } = useLocale()
  return <Skills locale={locale} t={t} asPage />
}
