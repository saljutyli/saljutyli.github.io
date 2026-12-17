import {
  Award,
  BarChart3,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Languages,
  Link2,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { asObj, emptyText, newId, type Obj } from './obj'

// Describes every part of the site content and how the dashboard edits it.
// The editors in fields.tsx are drawn from this description, so adding a field
// here is enough to make it editable.

interface Base {
  key: string
  label: string
  hint?: string
  /** Shown only when this returns true for the object that holds the field. */
  when?: (parent: Obj) => boolean
}

export type Field =
  | (Base & {
      kind: 'text'
      type?: 'text' | 'email' | 'url' | 'tel'
      ltr?: boolean
      optional?: boolean
      placeholder?: string
    })
  | (Base & { kind: 'localized'; multiline?: boolean; optional?: boolean })
  | (Base & { kind: 'number'; optional?: boolean })
  | (Base & { kind: 'select'; options: { value: string; label: string }[]; resets?: Obj })
  | (Base & { kind: 'checkbox' })
  | (Base & { kind: 'tags' })
  | (Base & { kind: 'localizedList'; addLabel: string; multiline?: boolean })
  | (Base & {
      kind: 'image'
      folder: string
      maxWidth: number
      /** Also stores a 640px copy under this key (for cards). */
      thumbKey?: string
      /** Offers to cover parts of the image (ID numbers) before upload. */
      mask?: boolean
      optional?: boolean
    })
  | (Base & { kind: 'icon' })
  | (Base & { kind: 'file'; folder: string; accept: string; extension: string })
  | (Base & { kind: 'group'; fields: Field[] })
  | (Base & {
      kind: 'list'
      addLabel: string
      itemTitle: (item: Obj, index: number) => string
      newItem: (list: unknown[]) => Obj
      fields: Field[]
    })

export interface SectionDef {
  id: string
  label: string
  icon: LucideIcon
  field: Field
}

/** Logos that come with the site (public/icons/tech). */
export const BUNDLED_ICONS = [
  'html5.svg',
  'css3.svg',
  'javascript.svg',
  'php.svg',
  'bootstrap.svg',
  'java.svg',
  'flutter.svg',
  'dart.svg',
  'firebase.svg',
  'git.svg',
  'mysql.svg',
  'oracle.svg',
]

const SOCIAL = [
  { value: 'github', label: 'GitHub' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'x', label: 'X (تويتر)' },
  { value: 'whatsapp', label: 'واتساب' },
  { value: 'email', label: 'البريد' },
]

const CATEGORIES = [
  { value: 'security', label: 'أمن سيبراني' },
  { value: 'management', label: 'إدارة' },
  { value: 'business', label: 'أعمال' },
  { value: 'language', label: 'لغات' },
  { value: 'computer', label: 'حاسب' },
]

const titleOf = (item: Obj, key: string, fallback: string) => {
  const t = asObj(item[key])
  return (typeof t.ar === 'string' && t.ar.trim()) || (typeof t.en === 'string' && t.en.trim()) || fallback
}

export const SECTIONS: SectionDef[] = [
  {
    id: 'profile',
    label: 'الملف الشخصي',
    icon: UserRound,
    field: {
      kind: 'group',
      key: 'profile',
      label: 'الملف الشخصي',
      fields: [
        { kind: 'localized', key: 'name', label: 'الاسم الكامل' },
        { kind: 'localized', key: 'shortName', label: 'الاسم المختصر (يطلع في أعلى الموقع)' },
        { kind: 'localized', key: 'role', label: 'المسمى' },
        { kind: 'localized', key: 'headline', label: 'تعريف قصير (الصفحة الرئيسية)', multiline: true },
        {
          kind: 'localizedList',
          key: 'about',
          label: 'نبذة عني (فقرات)',
          addLabel: 'إضافة فقرة',
          multiline: true,
        },
        { kind: 'localized', key: 'location', label: 'الموقع' },
        { kind: 'text', key: 'email', label: 'الإيميل', type: 'email', ltr: true },
        {
          kind: 'text',
          key: 'phone',
          label: 'رقم الجوال (للاتصال)',
          type: 'tel',
          ltr: true,
          hint: 'بالصيغة الدولية، مثل +9665xxxxxxxx',
        },
        { kind: 'text', key: 'phoneDisplay', label: 'رقم الجوال كما يظهر', ltr: true },
        {
          kind: 'image',
          key: 'avatar',
          label: 'الصورة الشخصية / الشخصية الكرتونية',
          folder: 'avatar',
          maxWidth: 800,
        },
        {
          kind: 'group',
          key: 'cv',
          label: 'السيرة الذاتية (PDF)',
          fields: [
            {
              kind: 'file',
              key: 'ar',
              label: 'السيرة بالعربي',
              folder: 'cv',
              accept: 'application/pdf',
              extension: 'pdf',
            },
            {
              kind: 'file',
              key: 'en',
              label: 'السيرة بالإنجليزي',
              folder: 'cv',
              accept: 'application/pdf',
              extension: 'pdf',
            },
          ],
        },
      ],
    },
  },
  {
    id: 'social',
    label: 'روابط التواصل',
    icon: Link2,
    field: {
      kind: 'list',
      key: 'social',
      label: 'روابط التواصل',
      addLabel: 'إضافة رابط',
      itemTitle: (item) => SOCIAL.find((s) => s.value === item.id)?.label ?? 'رابط',
      newItem: (list) => ({
        id: SOCIAL.find((s) => !list.some((x) => asObj(x).id === s.value))?.value ?? 'github',
        url: 'https://',
        handle: '',
      }),
      fields: [
        { kind: 'select', key: 'id', label: 'الحساب', options: SOCIAL },
        {
          kind: 'text',
          key: 'url',
          label: 'الرابط',
          type: 'url',
          ltr: true,
          hint: 'يبدأ بـ https:// (أو mailto: للإيميل)',
        },
        { kind: 'text', key: 'handle', label: 'النص اللي يظهر (اسم المستخدم أو الرقم)', ltr: true },
      ],
    },
  },
  {
    id: 'stats',
    label: 'الأرقام',
    icon: BarChart3,
    field: {
      kind: 'list',
      key: 'stats',
      label: 'الأرقام (تظهر بجانب الشخصية)',
      addLabel: 'إضافة رقم',
      itemTitle: (item) => `${String(item.value ?? '')} ${titleOf(item, 'label', 'رقم')}`,
      newItem: () => ({ value: '', label: emptyText() }),
      fields: [
        { kind: 'text', key: 'value', label: 'الرقم', ltr: true },
        { kind: 'localized', key: 'label', label: 'الوصف' },
      ],
    },
  },
  {
    id: 'skills',
    label: 'المهارات',
    icon: Code2,
    field: {
      kind: 'list',
      key: 'skills',
      label: 'مجموعات المهارات',
      addLabel: 'إضافة مجموعة',
      itemTitle: (item) => titleOf(item, 'title', 'مجموعة جديدة'),
      newItem: () => ({ id: newId('skills'), kind: 'tech', title: emptyText(), items: [] }),
      fields: [
        { kind: 'localized', key: 'title', label: 'اسم المجموعة' },
        {
          kind: 'select',
          key: 'kind',
          label: 'نوع المجموعة',
          options: [
            { value: 'tech', label: 'تقنيات مع شعارات' },
            { value: 'text', label: 'مهارات نصية' },
          ],
          resets: { items: [] },
          hint: 'تغيير النوع يمسح عناصر المجموعة.',
        },
        {
          kind: 'list',
          key: 'items',
          label: 'التقنيات',
          addLabel: 'إضافة تقنية',
          when: (g) => g.kind === 'tech',
          itemTitle: (item) => String(item.name || 'تقنية جديدة'),
          newItem: () => ({ name: '', icon: 'html5.svg' }),
          fields: [
            { kind: 'text', key: 'name', label: 'الاسم', ltr: true },
            { kind: 'icon', key: 'icon', label: 'الشعار' },
          ],
        },
        {
          kind: 'localizedList',
          key: 'items',
          label: 'المهارات',
          addLabel: 'إضافة مهارة',
          when: (g) => g.kind === 'text',
        },
      ],
    },
  },
  {
    id: 'languages',
    label: 'اللغات',
    icon: Languages,
    field: {
      kind: 'list',
      key: 'languages',
      label: 'اللغات',
      addLabel: 'إضافة لغة',
      itemTitle: (item) => titleOf(item, 'name', 'لغة جديدة'),
      newItem: () => ({ name: emptyText(), level: emptyText() }),
      fields: [
        { kind: 'localized', key: 'name', label: 'اللغة' },
        { kind: 'localized', key: 'level', label: 'المستوى' },
      ],
    },
  },
  {
    id: 'projects',
    label: 'المشاريع',
    icon: FolderGit2,
    field: {
      kind: 'list',
      key: 'projects',
      label: 'المشاريع',
      addLabel: 'إضافة مشروع',
      itemTitle: (item) => titleOf(item, 'title', 'مشروع جديد'),
      newItem: () => ({
        id: newId('project'),
        title: emptyText(),
        subtitle: emptyText(),
        summary: emptyText(),
        tags: [],
      }),
      fields: [
        { kind: 'localized', key: 'title', label: 'اسم المشروع' },
        { kind: 'localized', key: 'subtitle', label: 'وصف من سطر واحد' },
        { kind: 'localized', key: 'summary', label: 'الوصف', multiline: true },
        {
          kind: 'tags',
          key: 'tags',
          label: 'التقنيات المستخدمة',
          hint: 'افصل بينها بفاصلة، مثل: PHP, MySQL',
        },
        {
          kind: 'image',
          key: 'image',
          label: 'صورة المشروع',
          folder: 'projects',
          maxWidth: 1600,
          optional: true,
          hint: 'أفضل مقاس بنسبة 16:10، مثل 1600×1000.',
        },
        {
          kind: 'text',
          key: 'liveUrl',
          label: 'رابط المشروع المباشر',
          type: 'url',
          ltr: true,
          optional: true,
          placeholder: 'https://',
        },
        {
          kind: 'text',
          key: 'repoUrl',
          label: 'رابط الكود (GitHub)',
          type: 'url',
          ltr: true,
          optional: true,
          placeholder: 'https://',
        },
      ],
    },
  },
  {
    id: 'experience',
    label: 'الخبرات',
    icon: Briefcase,
    field: {
      kind: 'list',
      key: 'experience',
      label: 'الخبرات',
      addLabel: 'إضافة خبرة',
      itemTitle: (item) => titleOf(item, 'role', 'خبرة جديدة'),
      newItem: () => ({
        id: newId('job'),
        role: emptyText(),
        org: emptyText(),
        period: emptyText(),
        points: [],
      }),
      fields: [
        { kind: 'localized', key: 'role', label: 'المسمى الوظيفي' },
        { kind: 'localized', key: 'org', label: 'جهة العمل' },
        { kind: 'localized', key: 'place', label: 'المدينة', optional: true },
        { kind: 'localized', key: 'period', label: 'المدة', hint: 'مثل: 4 أشهر، أو 2024 – 2025' },
        { kind: 'localizedList', key: 'points', label: 'المهام والإنجازات', addLabel: 'إضافة نقطة' },
      ],
    },
  },
  {
    id: 'education',
    label: 'التعليم',
    icon: GraduationCap,
    field: {
      kind: 'list',
      key: 'education',
      label: 'التعليم',
      addLabel: 'إضافة مؤهل',
      itemTitle: (item) => titleOf(item, 'title', 'مؤهل جديد'),
      newItem: () => ({ id: newId('edu'), title: emptyText(), period: emptyText() }),
      fields: [
        { kind: 'localized', key: 'title', label: 'المؤهل أو التخصص' },
        { kind: 'localized', key: 'org', label: 'الجهة', optional: true },
        { kind: 'localized', key: 'period', label: 'السنة أو المدة' },
        { kind: 'localized', key: 'note', label: 'ملاحظة (مثل المعدل)', optional: true },
        { kind: 'checkbox', key: 'current', label: 'أدرسه حاليًا' },
      ],
    },
  },
  {
    id: 'certificates',
    label: 'الشهادات',
    icon: Award,
    field: {
      kind: 'list',
      key: 'certificates',
      label: 'الشهادات',
      addLabel: 'إضافة شهادة',
      itemTitle: (item) => titleOf(item, 'title', 'شهادة جديدة'),
      newItem: () => ({
        id: newId('cert'),
        title: emptyText(),
        issuer: emptyText(),
        date: emptyText(),
        category: 'security',
      }),
      fields: [
        { kind: 'localized', key: 'title', label: 'اسم الدورة' },
        { kind: 'localized', key: 'issuer', label: 'الجهة المانحة' },
        { kind: 'localized', key: 'date', label: 'التاريخ', hint: 'مثل: مايو 2026' },
        { kind: 'number', key: 'hours', label: 'عدد الساعات', optional: true },
        { kind: 'select', key: 'category', label: 'التصنيف', options: CATEGORIES },
        {
          kind: 'image',
          key: 'image',
          label: 'صورة الشهادة',
          folder: 'certificates',
          maxWidth: 1600,
          thumbKey: 'thumb',
          mask: true,
          optional: true,
          hint: 'قبل الرفع تقدر تغطي رقم الهوية وأي رمز تحقق بأداة الإخفاء.',
        },
      ],
    },
  },
]

/** Section name for an error path such as "projects[2].title.en". */
export function sectionLabelOf(path: string): string {
  const id = path.split(/[.[]/)[0]
  return SECTIONS.find((s) => s.id === id)?.label ?? id ?? ''
}
