import { Certificates } from '../components/sections/Certificates'
import { pageMeta } from '../lib/meta'
import { useLocale } from '../lib/use-locale'

export const meta = pageMeta('certificates')

export default function CertificatesPage() {
  const { locale, t } = useLocale()
  return <Certificates locale={locale} t={t} asPage />
}
