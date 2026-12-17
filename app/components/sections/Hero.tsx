import { Fragment } from 'react'
import { ArrowRight, Code2, Send } from 'lucide-react'
import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'
import { site } from '../../content/site'
import { assetUrl } from '../../lib/site'
import { SocialIcon } from '../icons'
import { buttonOutline, buttonPrimary } from '../ui'

export function Hero({ locale, t }: { locale: Locale; t: Messages }) {
  const { profile, social, stats } = site
  const [gpa, courses] = stats

  return (
    <section id="home" aria-labelledby="hero-title" className="relative scroll-mt-20 overflow-hidden">
      {/* Background glow and dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 size-[32rem] rounded-full bg-primary/20 blur-3xl ltr:-left-40 rtl:-right-40" />
        <div className="absolute top-1/3 size-[28rem] rounded-full bg-accent/10 blur-3xl ltr:-right-32 rtl:-left-32" />
        <div className="hero-dots absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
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
            <a href="#projects" className={buttonPrimary}>
              {t.hero.viewProjects}
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </a>
            <a href="#contact" className={buttonOutline}>
              {t.hero.contactMe}
              <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </a>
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

        {/* Avatar in a glowing ring. The drawing is not mirrored in Arabic, so the badges use fixed sides. */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md">
          <div className="relative aspect-square">
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full bg-gradient-to-b from-primary/40 via-primary/15 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full border-2 border-accent/70 shadow-[0_0_40px_rgb(59_130_246/0.45)]"
            />
            <div aria-hidden="true" className="absolute inset-0 rounded-full border border-accent/20" />
            <img
              src={assetUrl(profile.avatar)}
              alt={t.hero.avatarAlt}
              width={320}
              height={440}
              className="hero-float absolute bottom-[4%] left-1/2 h-[88%] w-auto -translate-x-1/2"
            />

            <div className="absolute top-[2%] flex items-center gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2 sm:top-[12%] sm:px-4 sm:py-3 shadow-xl backdrop-blur left-0">
              <span className="text-2xl font-bold text-accent">{gpa?.value}</span>
              <span className="text-xs leading-tight text-muted">{gpa?.label[locale]}</span>
            </div>
            <div className="absolute bottom-[4%] flex items-center gap-3 rounded-2xl border border-border bg-surface/90 px-3 py-2 sm:bottom-[14%] sm:px-4 sm:py-3 shadow-xl backdrop-blur right-0">
              <span className="text-2xl font-bold text-accent">{courses?.value}</span>
              <span className="text-xs leading-tight text-muted">{courses?.label[locale]}</span>
            </div>
            <div
              aria-hidden="true"
              className="absolute top-[44%] flex size-12 items-center justify-center rounded-2xl border border-border bg-surface/90 text-accent shadow-xl -right-2 sm:-right-6"
            >
              <Code2 className="size-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
