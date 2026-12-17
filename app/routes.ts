import { type RouteConfig, index, route } from '@react-router/dev/routes'
import { LOCALES } from './i18n/config'

export default [
  // "/" sends the visitor to /ar/ or /en/ (saved choice or browser language).
  index('routes/index.tsx'),
  // One route per language, so unknown paths such as /fr fall through to the 404 page.
  ...LOCALES.map((locale) => route(locale, 'routes/home.tsx', { id: `home-${locale}` })),
  // Admin dashboard: client-only, never pre-rendered, hidden from search engines.
  route('admin/*', 'routes/admin.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
