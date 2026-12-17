import { createContext, useContext } from 'react'
import { site } from './site'
import type { SiteContent } from './types'

const SiteContext = createContext<SiteContent>(site)

/** Lets the dashboard preview show a draft with the real site components. */
export const SiteProvider = SiteContext.Provider

/** Content the public components show: the built site's, or a draft in the dashboard preview. */
export function useSite(): SiteContent {
  return useContext(SiteContext)
}
