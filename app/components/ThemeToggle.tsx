import { useSyncExternalStore } from 'react'
import { applyTheme, currentTheme, subscribeToTheme } from '../lib/theme'
import type { Messages } from '../i18n/messages'

export function ThemeToggle({ t }: { t: Messages }) {
  // Pre-rendered HTML starts dark; the real theme is read once the page is live.
  const theme = useSyncExternalStore(subscribeToTheme, currentTheme, () => 'dark' as const)
  const next = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? t.themeToDark : t.themeToLight

  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={label}
      title={label}
      className="inline-flex size-10 items-center justify-center rounded-lg border border-border text-muted transition hover:bg-surface hover:text-fg"
    >
      {theme === 'dark' ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  )
}
