import type { Locale } from './config'

/**
 * Interface strings only (buttons, labels). Site content such as the bio,
 * projects and certificates will come from the admin dashboard, not from here.
 */
const en = {
  siteName: 'Portfolio',
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    experience: 'Experience',
    certificates: 'Certificates',
    contact: 'Contact',
  },
  switchLanguage: 'العربية',
  switchLanguageLabel: 'Switch to Arabic',
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  underConstructionTitle: 'Coming soon',
  underConstructionBody: 'This portfolio is being built. Content will be managed from the admin dashboard.',
  notFoundTitle: 'Page not found',
  notFoundBody: 'The page you are looking for does not exist.',
  backHome: 'Back to home',
  rights: 'All rights reserved.',
}

export type Messages = typeof en

const ar: Messages = {
  siteName: 'البورتفوليو',
  nav: {
    home: 'الرئيسية',
    about: 'عني',
    projects: 'المشاريع',
    experience: 'الخبرات',
    certificates: 'الشهادات',
    contact: 'تواصل معي',
  },
  switchLanguage: 'English',
  switchLanguageLabel: 'التبديل إلى الإنجليزية',
  themeToDark: 'التبديل إلى الوضع الداكن',
  themeToLight: 'التبديل إلى الوضع الفاتح',
  underConstructionTitle: 'قريبًا',
  underConstructionBody: 'الموقع قيد الإنشاء، والمحتوى بيكون قابل للإدارة من لوحة التحكم.',
  notFoundTitle: 'الصفحة غير موجودة',
  notFoundBody: 'الصفحة اللي تبحث عنها غير موجودة.',
  backHome: 'العودة للرئيسية',
  rights: 'جميع الحقوق محفوظة.',
}

export const messages: Record<Locale, Messages> = { ar, en }
