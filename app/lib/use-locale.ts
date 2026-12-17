import { useLocation } from 'react-router'
import { DEFAULT_LOCALE, isLocale, type Locale } from '../i18n/config'
import { messages, type Messages } from '../i18n/messages'

/** Reads the language from the first path segment ("/ar/..." or "/en/..."). */
export function localeFromPath(pathname: string): Locale | null {
  const first = pathname.split('/')[1]
  return isLocale(first) ? first : null
}

/** The language of the current page; the default language outside /ar and /en. */
export function useLocale(): { locale: Locale; t: Messages } {
  const { pathname } = useLocation()
  const locale = localeFromPath(pathname) ?? DEFAULT_LOCALE
  return { locale, t: messages[locale] }
}
