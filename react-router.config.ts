import type { Config } from '@react-router/dev/config'
import { LOCALES } from './app/i18n/config'
import { PAGES, pagePath } from './app/i18n/pages'

// The site is fully static (GitHub Pages): no server at runtime.
// Public pages are pre-rendered to HTML at build time (fast + SEO).
// Everything else (e.g. /admin) is served by the SPA fallback page.
export default {
  appDirectory: 'app',
  ssr: false,
  basename: process.env.BASE_PATH ?? '/',
  // Every page in every language, e.g. /ar, /ar/about, /en/projects.
  prerender: [
    '/',
    ...LOCALES.flatMap((locale) => PAGES.map((page) => pagePath(locale, page).replace(/\/$/, ''))),
  ],
} satisfies Config
