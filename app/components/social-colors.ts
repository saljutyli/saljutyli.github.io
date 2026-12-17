import type { SocialId } from '../content/types'

/** Brand color for each contact method (used on small icon tiles). */
export const SOCIAL_COLORS: Record<SocialId, string> = {
  github: 'bg-slate-800 text-white dark:bg-slate-700',
  linkedin: 'bg-[#0A66C2] text-white',
  x: 'bg-black text-white dark:bg-slate-950',
  whatsapp: 'bg-[#25D366] text-white',
  email: 'bg-rose-600 text-white',
}
