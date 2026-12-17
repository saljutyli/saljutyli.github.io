import { useEffect, useId, useRef, useState } from 'react'
import { ChevronDown, Download, FileText } from 'lucide-react'
import { LOCALES, otherLocale, type Locale } from '../i18n/config'
import type { Messages } from '../i18n/messages'
import { useSite } from '../content/context'
import { assetUrl } from '../lib/site'

/**
 * "Download CV" with a choice of language. The site's language comes first,
 * so one click on the first item downloads the CV in the language being read.
 */
export function CvMenu({
  locale,
  t,
  className = '',
  align = 'end',
}: {
  locale: Locale
  t: Messages
  className?: string
  /** Which edge of the button the list lines up with. */
  align?: 'start' | 'end'
}) {
  const site = useSite()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const root = useRef<HTMLDivElement>(null)
  const order: Locale[] = [locale, otherLocale(locale)].filter((l) => LOCALES.includes(l))

  // Close on Escape or on a click outside.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-accent/40 px-3 text-sm font-medium text-accent transition hover:bg-accent/10"
      >
        <Download aria-hidden="true" className="size-4" />
        {t.downloadCv}
        <ChevronDown aria-hidden="true" className={`size-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open ? (
        <div
          id={menuId}
          className={`absolute top-full z-50 mt-2 w-60 rounded-xl border border-border bg-surface p-2 shadow-xl ${
            align === 'end' ? 'end-0' : 'start-0'
          }`}
        >
          <p className="px-3 pt-1 pb-2 text-xs text-muted">{t.cv.choose}</p>
          <ul className="grid gap-1">
            {order.map((l) => (
              <li key={l}>
                <a
                  href={assetUrl(site.profile.cv[l])}
                  download
                  hrefLang={l}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition hover:bg-surface-2"
                >
                  <FileText aria-hidden="true" className="size-4 text-accent" />
                  <span className="flex-1 font-medium">{t.cv[l]}</span>
                  <span className="rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                    {t.cv.pdf}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
