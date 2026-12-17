import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import type { Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { site } from '../content/site'
import { assetUrl } from '../lib/site'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeToggle } from './ThemeToggle'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'] as const

export function SiteHeader({ locale, t }: { locale: Locale; t: Messages }) {
  const [open, setOpen] = useState(false)
  const cv = assetUrl(site.profile.cv[locale])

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
        <a href="#home" className="text-xl font-bold tracking-tight">
          {site.profile.shortName[locale]}
          <span className="text-accent">.</span>
        </a>

        <nav aria-label={t.menu} className="hidden items-center gap-1 text-sm lg:flex">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="rounded-lg px-3 py-2 text-muted transition hover:bg-surface hover:text-fg"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={cv}
            download
            className="hidden h-10 items-center gap-2 rounded-lg border border-accent/40 px-3 text-sm font-medium text-accent transition hover:bg-accent/10 sm:inline-flex"
          >
            <Download aria-hidden="true" className="size-4" />
            {t.downloadCv}
          </a>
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
            {SECTION_IDS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-muted transition hover:bg-surface hover:text-fg"
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a
                href={cv}
                download
                className="mt-2 flex items-center gap-2 rounded-lg border border-accent/40 px-3 py-2.5 font-medium text-accent"
              >
                <Download aria-hidden="true" className="size-4" />
                {t.downloadCv}
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
