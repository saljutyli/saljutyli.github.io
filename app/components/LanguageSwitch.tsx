import { Link, useLocation } from 'react-router'
import { LOCALE_STORAGE_KEY, otherLocale, type Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { switchLocalePath } from '../i18n/pages'

/** Opens the same page in the other language. */
export function LanguageSwitch({ locale, t }: { locale: Locale; t: Messages }) {
  const { pathname, hash } = useLocation()
  const target = otherLocale(locale)

  return (
    <Link
      to={switchLocalePath(pathname, hash, target)}
      lang={target}
      hrefLang={target}
      aria-label={t.switchLanguageLabel}
      onClick={() => {
        try {
          localStorage.setItem(LOCALE_STORAGE_KEY, target)
        } catch {
          // Storage can be blocked; switching still works for this visit.
        }
      }}
      className="inline-flex h-10 items-center rounded-lg border border-border px-3 text-sm font-medium text-muted transition hover:bg-surface hover:text-fg"
    >
      {t.switchLanguage}
    </Link>
  )
}
