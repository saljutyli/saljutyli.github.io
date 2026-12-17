import { Contact } from '../components/sections/Contact'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('contact')

export default function ContactPage() {
  const { locale, t } = useLocale()
  return <Contact locale={locale} t={t} asPage />
}
