import { type RouteConfig, index, route } from '@react-router/dev/routes'
import { LOCALES } from './i18n/config'
import { PAGES } from './i18n/pages'

export default [
  // "/" sends the visitor to /ar/ or /en/ (saved choice or browser language).
  index('routes/index.tsx'),
  // One layout per language (header + footer), with one page per menu item:
  // /ar/, /ar/about/, /ar/projects/ … Unknown paths fall through to the 404 page.
  ...LOCALES.map((locale) =>
    route(locale, 'routes/layout.tsx', { id: `layout-${locale}` }, [
      index('routes/home.tsx', { id: `home-${locale}` }),
      ...PAGES.filter((page) => page !== 'home').map((page) =>
        route(page, `routes/${page}.tsx`, { id: `${page}-${locale}` }),
      ),
    ]),
  ),
  // Admin dashboard: client-only, never pre-rendered, hidden from search engines.
  route('admin/*', 'routes/admin.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
