import type { SiteContent } from './types'
import { seed } from './seed'

// The build writes the latest version published from the dashboard to published.json
// (scripts/fetch-content.mjs). Without it (local work, or nothing published yet) the
// starting content in seed.ts is used.
const published = import.meta.glob<SiteContent>('./published.json', { eager: true, import: 'default' })

/** Content of the public site. */
export const site: SiteContent = Object.values(published)[0] ?? seed
