import { ArrowUp } from 'lucide-react'
import type { Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { useSite } from '../content/context'
import { SocialIcon } from './icons'

export function SiteFooter({ locale, t }: { locale: Locale; t: Messages }) {
  const site = useSite()
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 text-center md:flex-row md:justify-between md:text-start">
        <div>
          <p className="font-bold">{site.profile.name[locale]}</p>
          <p className="mt-1 text-sm text-muted">{t.footer.tagline}</p>
        </div>
        <ul className="flex gap-2">
          {site.social.map((s) => (
            <li key={s.id}>
              <a
                href={s.url}
                target={s.id === 'email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={t.social[s.id]}
                className="inline-flex size-10 items-center justify-center rounded-lg text-muted transition hover:bg-surface hover:text-accent"
              >
                <SocialIcon id={s.id} className="size-5" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-3 md:items-end">
          <a
            href="#main"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            {t.footer.backToTop}
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
          <p className="text-xs text-muted">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {site.profile.name[locale]}.{' '}
            {t.rights}
          </p>
        </div>
      </div>
    </footer>
  )
}
