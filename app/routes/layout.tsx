import { Outlet } from 'react-router'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { useLocale } from '../lib/use-locale'

/** Header and footer shared by every page of one language. */
export default function LocaleLayout() {
  const { locale, t } = useLocale()
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader locale={locale} t={t} />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter locale={locale} t={t} />
    </div>
  )
}
