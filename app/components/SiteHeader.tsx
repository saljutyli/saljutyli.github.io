import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router'
import { Menu, X } from 'lucide-react'
import type { Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { PAGES, pagePath } from '../i18n/pages'
import { useSite } from '../content/context'
import { CvMenu } from './CvMenu'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeToggle } from './ThemeToggle'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 transition ${
    isActive ? 'bg-accent/10 font-semibold text-accent' : 'text-muted hover:bg-surface hover:text-fg'
  }`

export function SiteHeader({ locale, t }: { locale: Locale; t: Messages }) {
  const site = useSite()
  const [open, setOpen] = useState(false)
  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-fg"
      >
        {t.skipToContent}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <Link to={pagePath(locale, 'home')} className="text-xl font-bold tracking-tight">
          {site.profile.shortName[locale]}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label={t.menu} className="hidden items-center gap-1 text-sm lg:flex">
          {PAGES.map((page) => (
            <NavLink key={page} to={pagePath(locale, page)} end={page === 'home'} className={linkClass}>
              {t.nav[page]}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CvMenu locale={locale} t={t} className="hidden sm:block" />
          <LanguageSwitch locale={locale} t={t} />
          <ThemeToggle t={t} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.menu}
            className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted transition hover:bg-surface hover:text-fg lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label={t.menu}
          className="border-t border-border bg-bg px-6 py-4 lg:hidden"
        >
          <ul className="grid gap-1">
            {PAGES.map((page) => (
              <li key={page}>
                <NavLink
                  to={pagePath(locale, page)}
                  end={page === 'home'}
                  onClick={() => setOpen(false)}
                  className={(state) => `block ${linkClass(state)} py-2.5`}
                >
                  {t.nav[page]}
                </NavLink>
              </li>
            ))}
          </ul>
          <CvMenu locale={locale} t={t} align="start" className="mt-3 sm:hidden" />
        </nav>
      ) : null}
    </header>
  )
}
