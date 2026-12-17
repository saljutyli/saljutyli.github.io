import type { ReactNode } from 'react'
import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { Route } from './+types/root'
import { dirOf } from './i18n/config'
import { useLocale } from './lib/use-locale'
import { themeInitScript } from './lib/theme'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import '@fontsource/tajawal/400.css'
import '@fontsource/tajawal/500.css'
import '@fontsource/tajawal/700.css'
import './app.css'

export const links: Route.LinksFunction = () => [
  { rel: 'icon', type: 'image/svg+xml', href: `${import.meta.env.BASE_URL}favicon.svg` },
]

export function Layout({ children }: { children: ReactNode }) {
  const { locale } = useLocale()
  return (
    // The theme script may change the class before React loads, so a class mismatch is expected.
    <html lang={locale} dir={dirOf(locale)} className="dark" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <Meta />
        <Links />
      </head>
      <body className="bg-bg font-sans text-fg">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}

/**
 * Body of the SPA fallback page (404.html) used for client-only routes such as
 * /admin. Those routes export a clientLoader, so the first render shows this
 * and matches the static HTML; the real page renders right after.
 */
export function HydrateFallback() {
  return <div className="min-h-screen" aria-busy="true" />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const title = isRouteErrorResponse(error) ? `${error.status}` : 'Error'
  const details = isRouteErrorResponse(error)
    ? error.statusText
    : 'Something went wrong. Please try again. — حدث خطأ، حاول مرة ثانية.'
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="mt-4 text-muted">{details}</p>
      {import.meta.env.DEV && error instanceof Error && error.stack ? (
        <pre className="mt-8 overflow-x-auto rounded-lg bg-surface p-4 text-start text-xs">{error.stack}</pre>
      ) : null}
    </main>
  )
}
