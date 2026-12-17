import { Link } from 'react-router'
import type { Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeToggle } from './ThemeToggle'

const SECTION_IDS = ['about', 'projects', 'experience', 'certificates', 'contact'] as const

export function SiteHeader({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link to={`/${locale}/`} className="text-lg font-bold">
          {t.siteName}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label={t.nav.home} className="hidden items-center gap-6 text-sm text-muted md:flex">
          {SECTION_IDS.map((id) => (
            <a key={id} href={`#${id}`} className="transition hover:text-fg">
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} t={t} />
          <ThemeToggle t={t} />
        </div>
      </div>
    </header>
  )
}
