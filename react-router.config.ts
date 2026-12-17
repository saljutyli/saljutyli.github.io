import type { Config } from '@react-router/dev/config'
import { LOCALES } from './app/i18n/config'

// The site is fully static (GitHub Pages): no server at runtime.
// Public pages are pre-rendered to HTML at build time (fast + SEO).
// Everything else (e.g. /admin) is served by the SPA fallback page.
export default {
  appDirectory: 'app',
  ssr: false,
  basename: process.env.BASE_PATH ?? '/',
  prerender: ['/', ...LOCALES.map((locale) => `/${locale}`)],
} satisfies Config
