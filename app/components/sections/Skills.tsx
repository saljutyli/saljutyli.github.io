import { Code2, Database, HeartHandshake, Server, ShieldCheck, Smartphone } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { assetUrl } from '../../lib/site'
import { Card, Chip, Section } from '../ui'

const GROUP_ICONS = {
  web: Code2,
  apps: Smartphone,
  data: Database,
  support: Server,
  security: ShieldCheck,
  soft: HeartHandshake,
} as const

export function Skills({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <Section id="skills" title={t.skills.title} subtitle={t.skills.subtitle} className="bg-surface-2/50">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {site.skills.map((group) => {
          const Icon = GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2
          return (
            <Card key={group.id} className="transition hover:-translate-y-1 hover:border-accent/50">
              <h3 className="flex items-center gap-2 font-semibold">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                {group.title[locale]}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.kind === 'tech'
                  ? group.items.map((s) => (
                      <li key={s.name}>
                        <Chip>
                          <img
                            src={assetUrl(`icons/tech/${s.icon}`)}
                            alt=""
                            width={20}
                            height={20}
                            loading="lazy"
                            className="size-5 dark:rounded dark:bg-white dark:p-0.5"
                          />
                          <span dir="ltr">{s.name}</span>
                        </Chip>
                      </li>
                    ))
                  : group.items.map((s) => (
                      <li key={s.en}>
                        <Chip className="text-muted">{s[locale]}</Chip>
                      </li>
                    ))}
              </ul>
            </Card>
          )
        })}
      </div>
    </Section>
  )
}
