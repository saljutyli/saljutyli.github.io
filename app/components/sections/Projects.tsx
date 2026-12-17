import { Clock, ExternalLink } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { assetUrl } from '../../lib/site'
import { SocialIcon } from '../icons'
import { Section, buttonOutline, buttonPrimary } from '../ui'

export function Projects({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Section id="projects" title={t.projects.title} subtitle={t.projects.subtitle}>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {site.projects.map((p) => (
          <li
            key={p.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
          >
            <div className="aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
              {p.image ? (
                <img
                  src={assetUrl(p.image)}
                  alt={`${t.projects.imageAlt} ${p.title[locale]}`}
                  width={960}
                  height={600}
                  loading="lazy"
                  className="size-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              ) : null}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold">{p.title[locale]}</h3>
              <p className="text-sm text-accent">{p.subtitle[locale]}</p>
              <p className="mt-3 flex-1 leading-7 text-muted">{p.summary[locale]}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <li
                    key={tag}
                    dir="ltr"
                    className="rounded-md bg-accent/10 px-2 py-1 text-xs font-medium text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonPrimary} px-4 py-2.5`}
                  >
                    <ExternalLink aria-hidden="true" className="size-4" />
                    {t.projects.live}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted">
                    <Clock aria-hidden="true" className="size-4" />
                    {t.projects.soon}
                  </span>
                )}
                {p.repoUrl ? (
                  <a
                    href={p.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonOutline} px-4 py-2.5`}
                  >
                    <SocialIcon id="github" className="size-4" />
                    {t.projects.code}
                  </a>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
