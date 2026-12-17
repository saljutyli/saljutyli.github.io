// Shared class names for the dashboard (always dark).

export const input =
  'w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

export const label = 'mb-1.5 block text-xs font-medium text-muted'

const button =
  'inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50'

export const btnPrimary = `${button} bg-primary text-primary-fg hover:bg-primary/90`
export const btnSecondary = `${button} border border-border bg-surface text-fg hover:bg-surface-2`
export const btnGhost = `${button} text-muted hover:bg-surface-2 hover:text-fg`
export const btnDanger = `${button} text-red-400 hover:bg-red-500/10`
export const btnSuccess = `${button} bg-emerald-600 text-white hover:bg-emerald-500`

export const card = 'rounded-2xl border border-border bg-surface p-5 shadow-sm'
