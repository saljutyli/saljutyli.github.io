import { useRef, useState, type KeyboardEvent } from 'react'
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Languages,
  Lock,
  Maximize2,
  Monitor,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react'
import type { SectionProps } from './types'
import type { CertificateCategory } from '../../content/types'
import { useSite } from '../../content/context'
import { dirOf } from '../../i18n/config'
import { assetUrl } from '../../lib/site'
import { Section } from '../ui'

const CATEGORY = {
  security: { icon: ShieldCheck, tone: 'bg-emerald-500/10 text-emerald-500' },
  management: { icon: Briefcase, tone: 'bg-blue-500/10 text-blue-500' },
  business: { icon: TrendingUp, tone: 'bg-amber-500/10 text-amber-500' },
  language: { icon: Languages, tone: 'bg-violet-500/10 text-violet-500' },
  computer: { icon: Monitor, tone: 'bg-sky-500/10 text-sky-500' },
} satisfies Record<CertificateCategory, { icon: unknown; tone: string }>

const viewerButton =
  'inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20'

export function Certificates({ locale, t, asPage }: SectionProps) {
  const site = useSite()
  const list = site.certificates
  const dialog = useRef<HTMLDialogElement>(null)
  const [current, setCurrent] = useState<number | null>(null)
  const shown = current === null ? null : list[current]
  const rtl = dirOf(locale) === 'rtl'

  const open = (i: number) => {
    setCurrent(i)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()
  const step = (delta: number) =>
    setCurrent((i) => (i === null ? i : (i + delta + list.length) % list.length))

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') step(rtl ? -1 : 1)
    if (e.key === 'ArrowLeft') step(rtl ? 1 : -1)
  }

  return (
    <Section
      asPage={asPage}
      id="certificates"
      title={t.certificates.title}
      subtitle={t.certificates.subtitle}
    >
      <p className="-mt-6 mb-8 inline-flex items-center gap-2 rounded-lg bg-surface-2 px-3 py-1.5 text-xs text-muted">
        <Lock aria-hidden="true" className="size-3.5" />
        {t.certificates.privacyNote}
      </p>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => {
          const { icon: Icon, tone } = CATEGORY[c.category]
          return (
            <li
              key={c.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-primary/10"
            >
              {c.image ? (
                <button
                  type="button"
                  onClick={() => open(i)}
                  aria-label={`${t.certificates.zoom}: ${c.title[locale]}`}
                  className="relative block aspect-[10/7] overflow-hidden border-b border-border bg-white"
                >
                  <img
                    src={assetUrl(c.thumb ?? c.image)}
                    alt={`${t.certificates.imageAlt} ${c.title[locale]}`}
                    width={640}
                    height={445}
                    loading="lazy"
                    className="size-full object-contain p-2 transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute end-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur">
                    <Maximize2 aria-hidden="true" className="size-3.5" />
                    {t.certificates.zoom}
                  </span>
                </button>
              ) : null}
              <div className="flex flex-1 flex-col gap-4 p-5">
                <div className="flex items-start gap-3">
                  <span
                    className={`inline-flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <div>
                    <h3 className="leading-7 font-semibold">{c.title[locale]}</h3>
                    <p className="mt-0.5 text-sm text-muted">{c.issuer[locale]}</p>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-3 text-xs text-muted">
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
              </div>
            </li>
          )
        })}
      </ul>

      {/* Full-size viewer. Escape, the close button or a click outside the image closes it. */}
      <dialog
        ref={dialog}
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label={shown ? shown.title[locale] : t.certificates.title}
        className="m-auto max-h-none w-full max-w-5xl bg-transparent p-4 backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm"
      >
        {shown?.image ? (
          <figure className="flex flex-col items-center gap-4">
            <img
              src={assetUrl(shown.image)}
              alt={`${t.certificates.imageAlt} ${shown.title[locale]}`}
              className="max-h-[78vh] w-auto rounded-xl bg-white shadow-2xl"
            />
            <figcaption className="flex w-full items-center justify-between gap-3 text-white">
              <button
                type="button"
                onClick={() => step(-1)}
                className={viewerButton}
                aria-label={t.certificates.previous}
              >
                <ChevronLeft aria-hidden="true" className="size-6 rtl:rotate-180" />
              </button>
              <div className="text-center">
                <p className="font-semibold">{shown.title[locale]}</p>
                <p className="text-sm text-white/70">
                  {shown.issuer[locale]} · {shown.date[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => step(1)}
                className={viewerButton}
                aria-label={t.certificates.next}
              >
                <ChevronRight aria-hidden="true" className="size-6 rtl:rotate-180" />
              </button>
            </figcaption>
          </figure>
        ) : null}
        <button
          type="button"
          onClick={close}
          aria-label={t.certificates.close}
          className={`${viewerButton} fixed end-4 top-4 bg-white/15`}
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </dialog>
    </Section>
  )
}
