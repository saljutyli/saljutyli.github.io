import type { ReactNode } from 'react'

/**
 * A block with a title. On its own page (asPage) the title is the page's h1;
 * on the home page it is an h2.
 */
export function Section({
  id,
  title,
  subtitle,
  children,
  className = '',
  asPage = false,
}: {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
  asPage?: boolean
}) {
  const headingId = `${id}-title`
  const Heading = asPage ? 'h1' : 'h2'
  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-20 py-14 sm:py-20 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10">
          <Heading
            id={headingId}
            className={`flex items-center gap-3 font-bold ${asPage ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'}`}
          >
            {title}
            <span aria-hidden="true" className="h-1 w-10 rounded-full bg-accent" />
          </Heading>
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
