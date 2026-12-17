import type { Locale } from '../i18n/config'

/** A text in both site languages. */
export type Localized = Record<Locale, string>

export type SocialId = 'github' | 'linkedin' | 'x' | 'whatsapp' | 'email'

export interface SocialLink {
  id: SocialId
  url: string
  /** What is shown next to the icon, e.g. the handle or the number. */
  handle: string
}

export interface Profile {
  name: Localized
  /** Short first name, used as the logo. */
  shortName: Localized
  role: Localized
  headline: Localized
  about: Localized[]
  location: Localized
  email: string
  /** E.164, e.g. +9665… */
  phone: string
  phoneDisplay: string
  /** Path under public/ */
  avatar: string
  /** CV file per language, path under public/ */
  cv: Record<Locale, string>
}

export interface Stat {
  value: string
  label: Localized
}

export interface TechSkill {
  name: string
  /** File name in public/icons/tech/ */
  icon: string
}

export type SkillGroup =
  | { kind: 'tech'; id: string; title: Localized; items: TechSkill[] }
  | { kind: 'text'; id: string; title: Localized; items: Localized[] }

export interface Language {
  name: Localized
  level: Localized
}

export interface Experience {
  id: string
  role: Localized
  org: Localized
  place?: Localized
  period: Localized
  points: Localized[]
}

export interface Education {
  id: string
  title: Localized
  org?: Localized
  period: Localized
  note?: Localized
  current?: boolean
}

export type CertificateCategory = 'security' | 'management' | 'business' | 'language' | 'computer'

export interface Certificate {
  id: string
  title: Localized
  issuer: Localized
  date: Localized
  hours?: number
  category: CertificateCategory
  /** Full-size image with the national ID hidden, path under public/. */
  image?: string
  /** Small version of the image, for the card. */
  thumb?: string
}

export interface Project {
  id: string
  title: Localized
  subtitle: Localized
  summary: Localized
  tags: string[]
  /** Path under public/ */
  image?: string
  liveUrl?: string
  repoUrl?: string
}

export interface SiteContent {
  profile: Profile
  social: SocialLink[]
  stats: Stat[]
  skills: SkillGroup[]
  languages: Language[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  certificates: Certificate[]
}
