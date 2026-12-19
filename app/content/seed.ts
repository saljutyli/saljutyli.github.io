import type { SiteContent } from './types'

/**
 * Starting content, taken from Sulaiman's CVs (Arabic and English) and his
 * certificates. The dashboard loads it into the first draft; after the first
 * publish, the site is built from the published version instead (see site.ts).
 */
export const seed: SiteContent = {
  profile: {
    name: { ar: 'سليمان الجطيلي', en: 'Sulaiman Al-Jutayli' },
    shortName: { ar: 'سليمان', en: 'Sulaiman' },
    role: { ar: 'طالب أمن سيبراني ومطوّر ويب', en: 'Cybersecurity Student & Web Developer' },
    headline: {
      ar: 'خريج دبلوم البرمجة وتطوير الويب، وأدرس الأمن السيبراني حاليًا. أبني مواقع وتطبيقات ويب، وعندي خبرة عملية في الدعم الفني وحل المشكلات التقنية.',
      en: 'Programming and Web Development diploma graduate, now studying cybersecurity. I build websites and web apps, with hands-on experience in technical support and troubleshooting.',
    },
    about: [
      {
        ar: 'أنا سليمان الجطيلي من القصيم. حصلت على دبلوم البرمجة وتطوير الويب من الكلية التقنية بمعدل 4.20، وأدرس حاليًا الأمن السيبراني.',
        en: 'I am Sulaiman Al-Jutayli from Al-Qassim. I earned a diploma in Programming and Web Development from the Technical College with a 4.20 GPA, and I am currently studying cybersecurity.',
      },
      {
        ar: 'تدربت أربعة أشهر في تقنية المعلومات بمستشفى الملك فهد التخصصي في بريدة، وعملت فيها على الدعم الفني وصيانة أجهزة الحاسب وتثبيت البرامج وحل مشكلات الشبكات. وعندي خبرة عملية في خدمة العملاء والمبيعات.',
        en: 'I completed four months of IT training at King Fahad Specialist Hospital in Buraydah, working on technical support, computer maintenance, software installation and network troubleshooting. I also have hands-on experience in customer service and sales.',
      },
      {
        ar: 'أبحث عن فرص في تقنية المعلومات والدعم الفني والبرمجة وتطوير الويب والأمن السيبراني.',
        en: 'I am looking for opportunities in IT, technical support, programming, web development and cybersecurity.',
      },
    ],
    location: { ar: 'القصيم، المملكة العربية السعودية', en: 'Al-Qassim, Saudi Arabia' },
    email: 'saljutyli@gmail.com',
    phone: '+966549347311',
    phoneDisplay: '+966 54 934 7311',
    avatar: 'images/avatar.webp',
    cv: {
      ar: 'cv/Sulaiman-Al-Jutayli-CV-ar.pdf',
      en: 'cv/Sulaiman-Al-Jutayli-CV-en.pdf',
    },
  },

  social: [
    { id: 'github', url: 'https://github.com/saljutyli', handle: 'saljutyli' },
    { id: 'linkedin', url: 'https://www.linkedin.com/in/sulaiman-aljutayli', handle: 'sulaiman-aljutayli' },
    { id: 'x', url: 'https://x.com/abo_anwar88', handle: '@abo_anwar88' },
    { id: 'whatsapp', url: 'https://wa.me/966549347311', handle: '+966 54 934 7311' },
    { id: 'email', url: 'mailto:saljutyli@gmail.com', handle: 'saljutyli@gmail.com' },
  ],

  stats: [
    { value: '4.20', label: { ar: 'معدل الدبلوم', en: 'Diploma GPA' } },
    { value: '8', label: { ar: 'دورات تدريبية', en: 'Training courses' } },
    { value: '4', label: { ar: 'أشهر تدريب في IT', en: 'Months of IT training' } },
  ],

  skills: [
    {
      kind: 'tech',
      id: 'web',
      title: { ar: 'تطوير الويب', en: 'Web Development' },
      items: [
        { name: 'HTML', icon: 'html5.svg' },
        { name: 'CSS', icon: 'css3.svg' },
        { name: 'JavaScript', icon: 'javascript.svg' },
        { name: 'PHP', icon: 'php.svg' },
        { name: 'Bootstrap', icon: 'bootstrap.svg' },
      ],
    },
    {
      kind: 'tech',
      id: 'apps',
      title: { ar: 'البرمجة والتطبيقات', en: 'Programming & Apps' },
      items: [
        { name: 'Java', icon: 'java.svg' },
        { name: 'Flutter', icon: 'flutter.svg' },
        { name: 'Dart', icon: 'dart.svg' },
        { name: 'Firebase', icon: 'firebase.svg' },
        { name: 'Git', icon: 'git.svg' },
      ],
    },
    {
      kind: 'tech',
      id: 'data',
      title: { ar: 'قواعد البيانات', en: 'Databases' },
      items: [
        { name: 'SQL / MySQL', icon: 'mysql.svg' },
        { name: 'Oracle Database', icon: 'oracle.svg' },
      ],
    },
    {
      kind: 'text',
      id: 'support',
      title: { ar: 'الدعم الفني والشبكات', en: 'IT Support & Networks' },
      items: [
        { ar: 'الدعم الفني ودعم المستخدمين', en: 'Technical and user support' },
        { ar: 'صيانة وتجميع أجهزة الحاسب', en: 'Computer maintenance and assembly' },
        { ar: 'تثبيت أنظمة التشغيل والبرامج', en: 'OS and software installation' },
        { ar: 'أساسيات الشبكات وإعداداتها', en: 'Network fundamentals and configuration' },
        { ar: 'استكشاف الأعطال وإصلاحها', en: 'Troubleshooting' },
        { ar: 'Microsoft Office', en: 'Microsoft Office' },
      ],
    },
    {
      kind: 'text',
      id: 'security',
      title: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      items: [
        { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
        { ar: 'حماية البيانات', en: 'Data protection' },
        { ar: 'أمن المعلومات', en: 'Information security' },
        { ar: 'اختبار البرمجيات', en: 'Software testing' },
      ],
    },
    {
      kind: 'text',
      id: 'soft',
      title: { ar: 'المهارات الشخصية', en: 'Soft Skills' },
      items: [
        { ar: 'التواصل الفعال', en: 'Effective communication' },
        { ar: 'العمل ضمن فريق', en: 'Teamwork' },
        { ar: 'حل المشكلات', en: 'Problem solving' },
        { ar: 'إدارة الوقت', en: 'Time management' },
        { ar: 'سرعة التعلم', en: 'Quick learning' },
        { ar: 'الاهتمام بالتفاصيل', en: 'Attention to detail' },
      ],
    },
  ],

  languages: [
    { name: { ar: 'العربية', en: 'Arabic' }, level: { ar: 'اللغة الأم', en: 'Native' } },
    { name: { ar: 'الإنجليزية', en: 'English' }, level: { ar: 'متوسط', en: 'Intermediate' } },
  ],

  projects: [
    {
      id: 'quizmaster',
      title: { ar: 'Quizmaster', en: 'Quizmaster' },
      subtitle: { ar: 'نظام إدارة الاختبارات الإلكترونية', en: 'Online Examination Management System' },
      summary: {
        ar: 'نظام اختبارات إلكتروني يوفر طريقة بسيطة وسهلة لإجراء الاختبارات. شاركت في تطويره، وأدرت المشروع وتابعت مراحل التنفيذ ونسقت مهام التطوير.',
        en: 'An online examination system that makes running tests simple and easy. I contributed to its development, managed the project, tracked its phases and coordinated development tasks.',
      },
      tags: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      image: 'images/projects/quizmaster.svg',
      liveUrl: 'https://saljutyli.github.io/quiz-master/',
      repoUrl: 'https://github.com/saljutyli/quiz-master',
    },
    {
      id: 'portfolio',
      title: { ar: 'موقع البورتفوليو', en: 'Portfolio Website' },
      subtitle: { ar: 'موقعي الشخصي', en: 'My personal website' },
      summary: {
        ar: 'هذا الموقع: بالعربي والإنجليزي، بوضع ليلي ونهاري، ويتنشر تلقائيًا على GitHub Pages مع كل تحديث.',
        en: 'This website: Arabic and English, dark and light themes, deployed automatically to GitHub Pages on every update.',
      },
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'GitHub Actions'],
      image: 'images/projects/portfolio.svg',
      liveUrl: 'https://saljutyli.github.io/',
      repoUrl: 'https://github.com/saljutyli/saljutyli.github.io',
    },
    {
      id: 'mycv',
      title: { ar: 'صفحتي الشخصية', en: 'My Personal Page' },
      subtitle: { ar: 'أول موقع شخصي سويته', en: 'My first personal website' },
      summary: {
        ar: 'أول صفحة شخصية بنيتها في الكلية التقنية: نبذة عني، ومهاراتي ودوراتي، ونموذج تواصل يفتح برنامج الإيميل والرسالة جاهزة.',
        en: 'The first personal page I built at the Technical College: about me, my skills and courses, and a contact form that opens the email app with the message ready.',
      },
      tags: ['HTML', 'CSS', 'JavaScript'],
      image: 'images/projects/mycv.svg',
      liveUrl: 'https://saljutyli.github.io/my-cv/',
      repoUrl: 'https://github.com/saljutyli/my-cv',
    },
  ],

  experience: [
    {
      id: 'kfsh',
      role: { ar: 'متدرب تقنية معلومات', en: 'IT Trainee' },
      org: { ar: 'مستشفى الملك فهد التخصصي', en: 'King Fahad Specialist Hospital' },
      place: { ar: 'بريدة', en: 'Buraydah' },
      period: { ar: '4 أشهر', en: '4 months' },
      points: [
        {
          ar: 'تقديم الدعم الفني لأكثر من 80 مستخدمًا والمساهمة في حل 90٪ من المشكلات التقنية.',
          en: 'Provided technical support to more than 80 users and helped resolve 90% of reported issues.',
        },
        {
          ar: 'صيانة أكثر من 30 جهاز حاسب والتحقق من جاهزيتها التشغيلية.',
          en: 'Maintained more than 30 computers and verified their operational readiness.',
        },
        {
          ar: 'تثبيت وإعداد أكثر من 40 برنامجًا وتطبيقًا حسب احتياج المستخدمين.',
          en: 'Installed and configured more than 40 programs and applications for users.',
        },
        {
          ar: 'تشخيص ومعالجة أكثر من 50 مشكلة في أجهزة الحاسب، وحل 85٪ منها في اليوم نفسه.',
          en: 'Diagnosed and resolved more than 50 computer issues, 85% of them on the same day.',
        },
      ],
    },
    {
      id: 'sales',
      role: { ar: 'بائع وكاشير', en: 'Sales Associate & Cashier' },
      org: { ar: 'مؤسسة الحسيني للعسل والعود', en: 'Al-Husseini Honey and Oud Establishment' },
      period: { ar: 'سنة واحدة', en: '1 year' },
      points: [
        {
          ar: 'استقبال أكثر من 40 عميلًا يوميًا وتقديم المنتجات المناسبة لهم، ورفع نسبة إتمام البيع إلى 75٪.',
          en: 'Served more than 40 customers daily and recommended suitable products, reaching a 75% sales conversion rate.',
        },
        {
          ar: 'تنفيذ أكثر من 120 عملية بيع أسبوعيًا وتحصيل المدفوعات النقدية والإلكترونية بدقة 99٪.',
          en: 'Processed more than 120 sales a week, handling cash and electronic payments with 99% accuracy.',
        },
        {
          ar: 'تشغيل نظام الكاشير وتسجيل المبيعات اليومية بنسبة خطأ أقل من 1٪.',
          en: 'Operated the POS system and recorded daily sales with an error rate below 1%.',
        },
        {
          ar: 'تنظيم المعروضات ومتابعة توفر أكثر من 100 صنف، وتقليل نفاد المنتجات بنسبة 25٪.',
          en: 'Organized displays and tracked more than 100 items, cutting stockouts by 25%.',
        },
      ],
    },
    {
      id: 'packaging',
      role: { ar: 'عامل تعبئة وتغليف', en: 'Packaging Worker' },
      org: { ar: 'مصنع أساس', en: 'Asas Factory' },
      period: { ar: 'سنة واحدة', en: '1 year' },
      points: [
        {
          ar: 'تعبئة وتغليف أكثر من 500 وحدة يوميًا بنسبة التزام بالمعايير بلغت 98٪.',
          en: 'Packaged more than 500 units daily with 98% compliance with standards.',
        },
        {
          ar: 'تجهيز المنتجات وفحصها قبل التعبئة، وخفض المنتجات التالفة بنسبة 20٪.',
          en: 'Prepared and inspected products before packaging, reducing damaged products by 20%.',
        },
        {
          ar: 'فحص مطابقة المنتجات لمتطلبات الجودة بدقة 97٪، والالتزام بإجراءات السلامة دون تسجيل حوادث.',
          en: 'Checked products against quality requirements with 97% accuracy and followed safety procedures with no accidents.',
        },
      ],
    },
  ],

  education: [
    {
      id: 'cyber',
      title: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      period: { ar: 'أدرس حاليًا', en: 'Currently studying' },
      current: true,
    },
    {
      id: 'diploma',
      title: { ar: 'دبلوم البرمجة وتطوير الويب', en: 'Diploma in Programming and Web Development' },
      org: { ar: 'الكلية التقنية', en: 'Technical College' },
      period: { ar: '2026', en: '2026' },
      note: { ar: 'المعدل 4.20', en: 'GPA 4.20' },
    },
  ],

  certificates: [
    {
      id: 'doroob-cybersecurity',
      image: 'images/certificates/doroob-cybersecurity.webp',
      thumb: 'images/certificates/doroob-cybersecurity-thumb.webp',
      title: { ar: 'الأمن السيبراني', en: 'Cybersecurity' },
      issuer: { ar: 'منصة دروب · هدف', en: 'Doroob · HRDF' },
      date: { ar: 'مايو 2026', en: 'May 2026' },
      hours: 2,
      category: 'security',
    },
    {
      id: 'imt-cybersecurity-specialist',
      image: 'images/certificates/imt-cybersecurity-specialist.webp',
      thumb: 'images/certificates/imt-cybersecurity-specialist-thumb.webp',
      title: { ar: 'مختص الأمن السيبراني', en: 'Cybersecurity Specialist' },
      issuer: { ar: 'مركز التحفيز الدولي للتدريب', en: 'International Motivation Training Center' },
      date: { ar: 'مارس 2025', en: 'March 2025' },
      hours: 15,
      category: 'security',
    },
    {
      id: 'doroob-it-project-management',
      image: 'images/certificates/doroob-it-project-management.webp',
      thumb: 'images/certificates/doroob-it-project-management-thumb.webp',
      title: { ar: 'إدارة مشاريع تقنية المعلومات', en: 'IT Project Management' },
      issuer: { ar: 'منصة دروب · هدف', en: 'Doroob · HRDF' },
      date: { ar: 'نوفمبر 2025', en: 'November 2025' },
      hours: 1,
      category: 'management',
    },
    {
      id: 'doroob-pmp-intro',
      image: 'images/certificates/doroob-pmp-intro.webp',
      thumb: 'images/certificates/doroob-pmp-intro-thumb.webp',
      title: { ar: 'مقدمة في إدارة المشاريع (PMP)', en: 'Introduction to Project Management (PMP)' },
      issuer: { ar: 'منصة دروب · هدف', en: 'Doroob · HRDF' },
      date: { ar: 'نوفمبر 2025', en: 'November 2025' },
      hours: 2,
      category: 'management',
    },
    {
      id: 'imt-office-computer-skills',
      image: 'images/certificates/imt-office-computer-skills.webp',
      thumb: 'images/certificates/imt-office-computer-skills-thumb.webp',
      title: {
        ar: 'مهارات استخدام الحاسب في الأعمال المكتبية والإدارية',
        en: 'Computer Skills for Office and Administrative Work',
      },
      issuer: { ar: 'مركز التحفيز الدولي للتدريب', en: 'International Motivation Training Center' },
      date: { ar: 'مارس 2025', en: 'March 2025' },
      hours: 60,
      category: 'computer',
    },
    {
      id: 'doroob-startup-marketing',
      image: 'images/certificates/doroob-startup-marketing.webp',
      thumb: 'images/certificates/doroob-startup-marketing-thumb.webp',
      title: { ar: 'التسويق للمشاريع الناشئة', en: 'Marketing for Startups' },
      issuer: { ar: 'منصة دروب · منشآت', en: "Doroob · Monsha'at" },
      date: { ar: 'نوفمبر 2025', en: 'November 2025' },
      hours: 2,
      category: 'business',
    },
    {
      id: 'doroob-pricing',
      image: 'images/certificates/doroob-pricing.webp',
      thumb: 'images/certificates/doroob-pricing-thumb.webp',
      title: { ar: 'تسعير منتجات المشاريع الصغيرة', en: 'Pricing Products for Small Businesses' },
      issuer: { ar: 'منصة دروب · هدف', en: 'Doroob · HRDF' },
      date: { ar: 'نوفمبر 2025', en: 'November 2025' },
      hours: 2,
      category: 'business',
    },
    {
      id: 'imt-english',
      image: 'images/certificates/imt-english.webp',
      thumb: 'images/certificates/imt-english-thumb.webp',
      title: {
        ar: 'كيف تتعلم اللغة الإنجليزية (طرق ومهارات)',
        en: 'How to Learn English: Methods and Skills',
      },
      issuer: { ar: 'مركز التحفيز الدولي للتدريب', en: 'International Motivation Training Center' },
      date: { ar: 'مارس 2025', en: 'March 2025' },
      hours: 25,
      category: 'language',
    },
  ],
}
