import { Link } from 'react-router'
import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  FolderGit2,
  Mail,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { pagePath, type PageId } from '../../i18n/pages'
import { useSite } from '../../content/context'
import { Section } from '../ui'
import type { SectionProps } from './types'
import type { SiteContent } from '../../content/types'

type ExplorePage = Exclude<PageId, 'home'>

const CARDS: { page: ExplorePage; icon: LucideIcon; count?: (site: SiteContent) => number }[] = [
  { page: 'about', icon: UserRound },
  {
    page: 'skills',
    icon: Code2,
    count: (site) => site.skills.reduce((n, g) => n + g.items.length, 0),
  },
  { page: 'projects', icon: FolderGit2, count: (site) => site.projects.length },
  { page: 'experience', icon: Briefcase, count: (site) => site.experience.length },
  { page: 'certificates', icon: Award, count: (site) => site.certificates.length },
  { page: 'contact', icon: Mail },
]

/** Home page: one card per page of the site. */
export function Explore({ locale, t }: SectionProps) {
  const site = useSite()
  return (
    <Section id="explore" title={t.home.exploreTitle} subtitle={t.home.exploreSubtitle}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map(({ page, icon: Icon, count: countOf }) => {
          const count = countOf?.(site)
          return (
            <li key={page}>
              <Link
                to={pagePath(locale, page)}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  {count ? <span className="text-3xl font-bold text-accent/80">{count}</span> : null}
                </div>
                <h3 className="mt-5 text-lg font-bold">{t.nav[page]}</h3>
                <p className="mt-1 flex-1 text-sm leading-6 text-muted">{t.home.cards[page]}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent">
                  {t.home.open}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                  />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
