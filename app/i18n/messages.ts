import type { Locale } from './config'

/**
 * Interface strings only (buttons, labels, section titles). Site content such
 * as the bio, projects and certificates lives in app/content and will be
 * managed from the admin dashboard.
 */
const en = {
  siteName: 'Sulaiman Al-Jutayli',
  skipToContent: 'Skip to content',
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    certificates: 'Certificates',
    contact: 'Contact',
  },
  menu: 'Menu',
  closeMenu: 'Close menu',
  downloadCv: 'Download CV',
  switchLanguage: 'العربية',
  switchLanguageLabel: 'Switch to Arabic',
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  hero: {
    greeting: "Hi, I'm",
    viewProjects: 'View my projects',
    contactMe: 'Contact me',
    avatarAlt: 'Cartoon character of Sulaiman waving',
  },
  about: {
    title: 'About me',
    location: 'Location',
    email: 'Email',
    phone: 'Phone',
    languages: 'Languages',
    education: 'Education',
  },
  skills: { title: 'Skills', subtitle: 'Technologies and skills I work with' },
  projects: {
    title: 'My projects',
    subtitle: 'Work I built or took part in',
    live: 'Live demo',
    code: 'Source code',
    soon: 'Live link coming soon',
    imageAlt: 'Screenshot of',
  },
  experience: { title: 'Experience', subtitle: 'Work and training' },
  certificates: {
    title: 'Certificates',
    subtitle: 'Training courses I completed',
    hours: (n: number) => (n === 1 ? '1 training hour' : `${n} training hours`),
  },
  contact: {
    title: 'Contact me',
    subtitle: 'Send me a message or reach me directly',
    name: 'Your name',
    email: 'Your email',
    subject: 'Subject',
    message: 'Message',
    namePlaceholder: 'Enter your name',
    emailPlaceholder: 'Enter your email',
    subjectPlaceholder: 'Enter the subject',
    messagePlaceholder: 'Write your message…',
    send: 'Send message',
    sendNote: 'This opens your email app with the message ready to send.',
    orReach: 'Or reach me on',
  },
  social: { github: 'GitHub', linkedin: 'LinkedIn', x: 'X (Twitter)', whatsapp: 'WhatsApp', email: 'Email' },
  footer: { tagline: 'Building websites and solving technical problems.', backToTop: 'Back to top' },
  underConstructionTitle: 'Coming soon',
  underConstructionBody: 'This part is being built.',
  notFoundTitle: 'Page not found',
  notFoundBody: 'The page you are looking for does not exist.',
  backHome: 'Back to home',
  rights: 'All rights reserved.',
}

export type Messages = typeof en

const ar: Messages = {
  siteName: 'سليمان الجطيلي',
  skipToContent: 'انتقل إلى المحتوى',
  nav: {
    home: 'الرئيسية',
    about: 'عني',
    skills: 'المهارات',
    projects: 'المشاريع',
    experience: 'الخبرات',
    certificates: 'الشهادات',
    contact: 'تواصل معي',
  },
  menu: 'القائمة',
  closeMenu: 'إغلاق القائمة',
  downloadCv: 'تحميل السيرة الذاتية',
  switchLanguage: 'English',
  switchLanguageLabel: 'التبديل إلى الإنجليزية',
  themeToDark: 'التبديل إلى الوضع الداكن',
  themeToLight: 'التبديل إلى الوضع الفاتح',
  hero: {
    greeting: 'مرحبًا، أنا',
    viewProjects: 'استعرض مشاريعي',
    contactMe: 'تواصل معي',
    avatarAlt: 'شخصية كرتونية لسليمان تلوّح بيدها',
  },
  about: {
    title: 'نبذة عني',
    location: 'الموقع',
    email: 'البريد الإلكتروني',
    phone: 'الجوال',
    languages: 'اللغات',
    education: 'التعليم',
  },
  skills: { title: 'المهارات', subtitle: 'التقنيات والمهارات اللي أشتغل عليها' },
  projects: {
    title: 'مشاريعي',
    subtitle: 'أعمال بنيتها أو شاركت فيها',
    live: 'عرض المشروع',
    code: 'الكود',
    soon: 'رابط المشروع قريبًا',
    imageAlt: 'لقطة شاشة من',
  },
  experience: { title: 'الخبرات', subtitle: 'العمل والتدريب' },
  certificates: {
    title: 'الشهادات',
    subtitle: 'دورات تدريبية أكملتها',
    hours: (n: number) =>
      n === 1
        ? 'ساعة تدريبية واحدة'
        : n === 2
          ? 'ساعتان تدريبيتان'
          : n <= 10
            ? `${n} ساعات تدريبية`
            : `${n} ساعة تدريبية`,
  },
  contact: {
    title: 'تواصل معي',
    subtitle: 'أرسل لي رسالة أو تواصل معي مباشرة',
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    subject: 'الموضوع',
    message: 'الرسالة',
    namePlaceholder: 'اكتب اسمك',
    emailPlaceholder: 'اكتب بريدك الإلكتروني',
    subjectPlaceholder: 'اكتب موضوع الرسالة',
    messagePlaceholder: 'اكتب رسالتك…',
    send: 'إرسال الرسالة',
    sendNote: 'يفتح تطبيق البريد عندك والرسالة جاهزة للإرسال.',
    orReach: 'أو تواصل معي عبر',
  },
  social: { github: 'GitHub', linkedin: 'LinkedIn', x: 'X (تويتر)', whatsapp: 'واتساب', email: 'البريد' },
  footer: { tagline: 'أبني مواقع الويب وأحل المشكلات التقنية.', backToTop: 'العودة للأعلى' },
  underConstructionTitle: 'قريبًا',
  underConstructionBody: 'هذا الجزء قيد الإنشاء.',
  notFoundTitle: 'الصفحة غير موجودة',
  notFoundBody: 'الصفحة اللي تبحث عنها غير موجودة.',
  backHome: 'العودة للرئيسية',
  rights: 'جميع الحقوق محفوظة.',
}

export const messages: Record<Locale, Messages> = { ar, en }
