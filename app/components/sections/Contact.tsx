import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { buildMailto } from '../../lib/mailto'
import { SocialIcon } from '../icons'
import { SOCIAL_COLORS } from '../social-colors'
import { Card, Section, buttonPrimary } from '../ui'

const field =
  'mt-2 w-full rounded-xl border border-border bg-surface-2 px-4 py-3 text-fg placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none'

export function Contact({ t }: { locale: Locale; t: Messages }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    window.location.href = buildMailto(site.profile.email, form)
  }

  return (
    <Section id="contact" title={t.contact.title} subtitle={t.contact.subtitle} className="bg-surface-2/50">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium">
              {t.contact.name}
              <input
                required
                autoComplete="name"
                value={form.name}
                onChange={set('name')}
                placeholder={t.contact.namePlaceholder}
                className={field}
              />
            </label>
            <label className="text-sm font-medium">
              {t.contact.email}
              <input
                required
                type="email"
                dir="ltr"
                autoComplete="email"
                value={form.email}
                onChange={set('email')}
                placeholder={t.contact.emailPlaceholder}
                className={`${field} rtl:text-right`}
              />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              {t.contact.subject}
              <input
                required
                value={form.subject}
                onChange={set('subject')}
                placeholder={t.contact.subjectPlaceholder}
                className={field}
              />
            </label>
            <label className="text-sm font-medium sm:col-span-2">
              {t.contact.message}
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={set('message')}
                placeholder={t.contact.messagePlaceholder}
                className={`${field} resize-y`}
              />
            </label>
            <div className="sm:col-span-2">
              <button type="submit" className={`${buttonPrimary} w-full`}>
                <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                {t.contact.send}
              </button>
              <p className="mt-3 text-center text-xs text-muted">{t.contact.sendNote}</p>
            </div>
          </form>
        </Card>

        <Card>
          <h3 className="font-semibold">{t.contact.orReach}</h3>
          <ul className="mt-5 space-y-3">
            {site.social.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target={s.id === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-border bg-surface-2 p-3 transition hover:border-accent/60"
                >
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg ${SOCIAL_COLORS[s.id]}`}
                  >
                    <SocialIcon id={s.id} className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold">{t.social[s.id]}</span>
                    <span dir="ltr" className="block truncate text-sm text-muted rtl:text-right">
                      {s.handle}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  )
}
