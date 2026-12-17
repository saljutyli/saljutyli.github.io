/**
 * Public address of the site, e.g. https://user.github.io or https://user.github.io/repo.
 * Set at build time by the deploy workflow (VITE_SITE_URL). Empty locally.
 */
const SITE_URL = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')

/** Router base path: "/" or "/repo/". */
const BASE_PATH = import.meta.env.BASE_URL

/** Turns an app path such as "/ar/" into a full URL for canonical and hreflang tags. */
export function absoluteUrl(path: string): string {
  const clean = path.replace(/^\/+/, '')
  if (SITE_URL) return `${SITE_URL}/${clean}`
  return `${BASE_PATH}${clean}`
}

/** URL of a file in public/ (images, icons, CV files), respecting the base path. Full https links are kept. */
export function assetUrl(path: string): string {
  // Full links (uploaded files) and local previews in the dashboard are used as they are.
  if (/^(https:\/\/|blob:)/i.test(path)) return path
  return `${BASE_PATH}${path.replace(/^\/+/, '')}`
}

/** Logo of a technology: a bundled icon name ("react.svg") or an uploaded file. */
export function techIconUrl(icon: string): string {
  return icon.includes('/') ? assetUrl(icon) : assetUrl(`icons/tech/${icon}`)
}
