import { Briefcase, Calendar, Clock, Languages, Monitor, ShieldCheck, TrendingUp } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import type { CertificateCategory } from '../../content/types'
import { site } from '../../content/site'
import { Section } from '../ui'

const CATEGORY = {
  security: { icon: ShieldCheck, tone: 'bg-emerald-500/10 text-emerald-500' },
  management: { icon: Briefcase, tone: 'bg-blue-500/10 text-blue-500' },
  business: { icon: TrendingUp, tone: 'bg-amber-500/10 text-amber-500' },
  language: { icon: Languages, tone: 'bg-violet-500/10 text-violet-500' },
  computer: { icon: Monitor, tone: 'bg-sky-500/10 text-sky-500' },
} satisfies Record<CertificateCategory, { icon: unknown; tone: string }>

export function Certificates({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Section id="certificates" title={t.certificates.title} subtitle={t.certificates.subtitle}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.certificates.map((c) => {
          const { icon: Icon, tone } = CATEGORY[c.category]
          return (
            <li
              key={c.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-accent/50"
            >
              <span className={`inline-flex size-11 items-center justify-center rounded-xl ${tone}`}>
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-4 flex-1 leading-7 font-semibold">{c.title[locale]}</h3>
              <p className="mt-2 text-sm text-muted">{c.issuer[locale]}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar aria-hidden="true" className="size-3.5" />
                  {c.date[locale]}
                </span>
                {c.hours ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden="true" className="size-3.5" />
                    {t.certificates.hours(c.hours)}
                  </span>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
