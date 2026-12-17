import { Projects } from '../components/sections/Projects'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('projects')

export default function ProjectsPage() {
  const { locale, t } = useLocale()
  return <Projects locale={locale} t={t} asPage />
}
