import { Briefcase, MapPin } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { Section } from '../ui'

export function Experience({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Section
      id="experience"
      title={t.experience.title}
      subtitle={t.experience.subtitle}
      className="bg-surface-2/50"
    >
      <ol className="relative space-y-8 border-s-2 border-border ps-8">
        {site.experience.map((job) => (
          <li key={job.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1 -start-[2.6rem] flex size-8 items-center justify-center rounded-full border-2 border-accent bg-bg text-accent"
            >
              <Briefcase className="size-4" />
            </span>
            <div className="rounded-2xl border border-border bg-surface p-6 transition hover:border-accent/50">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{job.role[locale]}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted">
                    <span className="font-medium text-accent">{job.org[locale]}</span>
                    {job.place ? (
                      <span className="inline-flex items-center gap-1">
                        <MapPin aria-hidden="true" className="size-3.5" />
                        {job.place[locale]}
                      </span>
                    ) : null}
                  </p>
                </div>
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-fg">
                  {job.period[locale]}
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-muted">
                {job.points.map((point, i) => (
                  <li key={i} className="flex gap-3 leading-7">
                    <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                    {point[locale]}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
