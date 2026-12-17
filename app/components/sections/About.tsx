import { GraduationCap, Languages, Mail, MapPin, Phone } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { Card, Section } from '../ui'

export function About({ locale, t }: { locale: Locale; t: Messages }) {
  const { profile, education, languages } = site
  const info = [
    { icon: MapPin, label: t.about.location, value: profile.location[locale] },
    { icon: Mail, label: t.about.email, value: profile.email, href: `mailto:${profile.email}`, ltr: true },
    {
      icon: Phone,
      label: t.about.phone,
      value: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      ltr: true,
    },
  ]

  return (
    <Section id="about" title={t.about.title}>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card className="space-y-4 leading-8 text-muted">
          {profile.about.map((p, i) => (
            <p key={i}>{p[locale]}</p>
          ))}
          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            {info.map(({ icon: Icon, label, value, href, ltr }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-accent" />
                <span className="min-w-0">
                  <span className="block text-xs text-muted">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      dir={ltr ? 'ltr' : undefined}
                      className="block truncate text-sm font-medium text-fg hover:text-accent"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="block text-sm font-medium text-fg">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="grid gap-6">
          <Card>
            <h3 className="flex items-center gap-2 font-semibold">
              <GraduationCap aria-hidden="true" className="size-5 text-accent" />
              {t.about.education}
            </h3>
            <ul className="mt-4 space-y-4">
              {education.map((e) => (
                <li key={e.id} className="border-s-2 border-accent/50 ps-4">
                  <p className="font-medium">{e.title[locale]}</p>
                  <p className="mt-1 text-sm text-muted">
                    {[e.org?.[locale], e.period[locale], e.note?.[locale]].filter(Boolean).join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="flex items-center gap-2 font-semibold">
              <Languages aria-hidden="true" className="size-5 text-accent" />
              {t.about.languages}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-3">
              {languages.map((l) => (
                <li key={l.name.en} className="rounded-xl border border-border bg-surface-2 px-4 py-3">
                  <p className="font-medium">{l.name[locale]}</p>
                  <p className="text-sm text-muted">{l.level[locale]}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Section>
  )
}
