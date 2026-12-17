import type { ReactNode } from 'react'

/** A page section with an anchor id and a title, offset for the sticky header. */
export function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}) {
  const headingId = `${id}-title`
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 py-16 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <h2 id={headingId} className="flex items-center gap-3 text-2xl font-bold sm:text-3xl">
            {title}
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-accent" />
          </h2>
          {subtitle ? <p className="mt-2 text-muted">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-border bg-surface p-6 shadow-sm shadow-black/5 ${className}`}>
      {children}
    </div>
  )
}

export function Chip({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg border border-border bg-surface-2 px-3 py-1.5 text-sm ${className}`}
    >
      {children}
    </span>
  )
}

export const buttonPrimary =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-fg shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-blue-500'

export const buttonOutline =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-accent hover:text-accent'
