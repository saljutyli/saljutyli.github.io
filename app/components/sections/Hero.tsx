import { Fragment, type CSSProperties } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Send } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { pagePath } from '../../i18n/pages'
import type { TechSkill } from '../../content/types'
import { useSite } from '../../content/context'
import { assetUrl, techIconUrl } from '../../lib/site'
import { SocialIcon } from '../icons'
import { buttonOutline, buttonPrimary } from '../ui'

/** A ring of tech logos that turns slowly; the logos stay upright. */
function LogoRing({
  skills,
  radius,
  duration,
  reverse = false,
}: {
  skills: TechSkill[]
  /** Distance from the centre, in % of the square. */
  radius: number
  duration: string
  reverse?: boolean
}) {
  const style = {
    '--orbit-duration': duration,
    '--orbit-direction': reverse ? 'reverse' : 'normal',
    '--orbit-upright-direction': reverse ? 'normal' : 'reverse',
  } as CSSProperties
  return (
    <div aria-hidden="true" className="orbit absolute inset-0" style={style}>
      {skills.map((s, i) => {
        const angle = (i / skills.length) * 2 * Math.PI - Math.PI / 2
        return (
          <div
            key={s.name}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${50 + radius * Math.cos(angle)}%`,
              top: `${50 + radius * Math.sin(angle)}%`,
            }}
          >
            <div
              className="orbit-upright flex size-9 items-center justify-center rounded-full bg-white shadow-lg ring-1 shadow-black/10 ring-slate-200 sm:size-11"
              style={style}
              title={s.name}
            >
              <img
                src={techIconUrl(s.icon)}
                alt=""
                width={24}
                height={24}
                className="size-5 sm:size-6"
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  const site = useSite()
  const { profile, social, stats } = site
  const techSkills: TechSkill[] = site.skills.flatMap((g) => (g.kind === 'tech' ? g.items : []))
  // The bigger ring gets the first logos, the smaller one the rest.
  const outer = techSkills.slice(0, 7)
  const inner = techSkills.slice(7)
  const [gpa, courses] = stats

  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-20 overflow-hidden">
      {/* Background glow and dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 size-[32rem] rounded-full bg-primary/20 blur-3xl ltr:-left-40 rtl:-right-40" />
        <div className="absolute top-1/3 size-[28rem] rounded-full bg-accent/10 blur-3xl ltr:-right-32 rtl:-left-32" />
        <div className="hero-dots absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 md:grid-cols-[1.1fr_0.9fr] md:py-20">
        <div>
          <p className="font-medium text-accent">{t.hero.greeting}</p>
          <h1 id="hero-title" className="mt-3 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            {/* Each word stays whole, so “Al-Jutayli” never breaks at the hyphen. */}
            {profile.name[locale].split(' ').map((word, i) => (
              <Fragment key={i}>
                {i > 0 ? ' ' : null}
                <span className="whitespace-nowrap">{word}</span>
              </Fragment>
            ))}
            <span className="text-accent">.</span>
          </h1>
          <p className="mt-4 text-lg font-semibold text-accent sm:text-xl">{profile.role[locale]}</p>
          <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
            {profile.headline[locale]}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={pagePath(locale, 'projects')} className={buttonPrimary}>
              {t.hero.viewProjects}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
            <Link to={pagePath(locale, 'contact')} className={buttonOutline}>
              {t.hero.contactMe}
              <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-3">
            {social.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target={s.id === 'email' ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={t.social[s.id]}
                  title={t.social[s.id]}
                  className="inline-flex size-11 items-center justify-center rounded-xl border border-border bg-surface text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                >
                  <SocialIcon id={s.id} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Avatar inside two rings of tech logos. The drawing is not mirrored in Arabic, so the badges use fixed sides. */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
          <div className="relative aspect-square">
            <div
              aria-hidden="true"
              className="absolute inset-[22%] rounded-full bg-gradient-to-b from-primary/40 via-primary/15 to-transparent blur-sm"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[4%] rounded-full border border-dashed border-accent/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[19%] rounded-full border-2 border-accent/60 shadow-[0_0_40px_rgb(59_130_246/0.35)]"
            />

            <LogoRing skills={outer} radius={46} duration="70s" />
            <LogoRing skills={inner} radius={31} duration="50s" reverse />

            <img
              src={assetUrl(profile.avatar)}
              alt={t.hero.avatarAlt}
              width={320}
              height={440}
              className="absolute top-1/2 left-1/2 z-10 h-[58%] w-auto -translate-x-1/2 -translate-y-1/2 drop-shadow-xl"
            />

            <div className="absolute top-0 left-0 z-20 flex items-center gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2 shadow-xl backdrop-blur sm:px-4 sm:py-3">
              <span className="text-2xl font-bold text-accent">{gpa?.value}</span>
              <span className="text-xs leading-tight text-muted">{gpa?.label[locale]}</span>
            </div>
            <div className="absolute right-0 bottom-0 z-20 flex items-center gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2 shadow-xl backdrop-blur sm:px-4 sm:py-3">
              <span className="text-2xl font-bold text-accent">{courses?.value}</span>
              <span className="text-xs leading-tight text-muted">{courses?.label[locale]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
