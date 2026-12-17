import type { Locale } from '../../i18n/config'
import type { Messages } from '../../i18n/messages'

export interface SectionProps {
  locale: Locale
  t: Messages
  /** Shown as its own page: the title becomes the page's h1. */
  asPage?: boolean
}
