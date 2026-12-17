import { isLocale, type Locale } from './config'

/** The site's pages, in menu order. Each one has its own URL per language. */
export const PAGES = ['home', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'] as const

export type PageId = (typeof PAGES)[number]

export function isPageId(value: unknown): value is PageId {
  return typeof value === 'string' && (PAGES as readonly string[]).includes(value)
}

/** App path of a page, e.g. "/ar/" or "/en/projects/". */
export function pagePath(locale: Locale, page: PageId): string {
  return page === 'home' ? `/${locale}/` : `/${locale}/${page}/`
}

/** The page of an app path, or null when the path is not one of the site's pages. */
export function pageFromPath(pathname: string): PageId | null {
  const [, locale, page = ''] = pathname.split('/')
  if (!isLocale(locale)) return null
  if (page === '') return 'home'
  return isPageId(page) && page !== 'home' ? page : null
}

/** The same page in another language (keeps the hash). */
export function switchLocalePath(pathname: string, hash: string, target: Locale): string {
  const page = pageFromPath(pathname) ?? 'home'
  return `${pagePath(target, page)}${hash}`
}
