/**
 * Single source of truth for navigation, CTAs and headline copy.
 *
 * Every claim here is traceable to `gillasBacklog.md`. Nothing about customer
 * counts, revenue growth, partners or certifications is asserted, because no
 * verified data for those exists.
 */

export const BRAND = {
  name: 'گیلاس',
  latin: 'Gilas',
  tagline: 'پنل مدیریت سالن زیبایی',
} as const;

/** Where the primary conversion action goes. */
export const ROUTES = {
  /** Prototype sign-up step — mirrors Feature 1.1 (register with mobile number). */
  signup: '/signup/',
  demo: '#demo',
} as const;

export type NavItem = { label: string; href: string };

/** Each entry points at a section that actually exists on the page. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'امکانات', href: '#features' },
  { label: 'صفحه رزرو', href: '#booking' },
  { label: 'پنل مدیریت', href: '#workspace' },
  { label: 'مسیر یک نوبت', href: '#lifecycle' },
  { label: 'سؤال‌های متداول', href: '#faq' },
];

export const HERO = {
  eyebrow: 'برای سالن‌های زیبایی کوچک و بزرگ',
  titleLead: 'سالن زیبایی‌تان را',
  titleAccent: 'بدون دفتر و تماس تلفنی',
  titleTail: 'مدیریت کنید',
  description:
    'گیلاس نوبت‌دهی آنلاین، تقویم پرسنل، پرونده مشتری، پیامک خودکار و حساب‌وکتاب سالن را در یک پنل ساده جمع می‌کند. تحت وب است؛ نیازی به نصب هیچ نرم‌افزاری ندارید.',
  primaryCta: 'ساخت پنل سالن',
  secondaryCta: 'درخواست دمو',
} as const;

/**
 * The strip under the hero. It replaces the reference layout's "trusted
 * partners" logo row: we have no real partner or customer logos, so the slot
 * carries verifiable product facts instead of fabricated social proof.
 */
export const VALUE_PROPS = [
  {
    id: 'no-install',
    accent: 'teal',
    title: 'بدون نصب نرم‌افزار',
    body: 'تحت وب است و از موبایل، تبلت و کامپیوتر باز می‌شود.',
    icon: 'devices',
  },
  {
    id: 'no-account',
    accent: 'rose',
    title: 'رزرو بدون ساخت حساب',
    body: 'مشتری فقط نام و شماره تماس می‌دهد و نوبتش ثبت می‌شود.',
    icon: 'user-check',
  },
  {
    id: 'no-clash',
    accent: 'green',
    title: 'جلوگیری از تداخل نوبت',
    body: 'ساعت کاری، مرخصی و مدت هر خدمت هم‌زمان بررسی می‌شود.',
    icon: 'shield',
  },
  {
    id: 'always-open',
    accent: 'amber',
    title: 'رزرو در تمام شبانه‌روز',
    body: 'صفحه رزرو سالن همیشه باز است، حتی وقتی سالن تعطیل است.',
    icon: 'clock',
  },
] as const;

export const HOW_IT_WORKS = [
  {
    step: 1,
    accent: 'rose',
    title: 'سالن را بسازید',
    body: 'با شماره موبایل ثبت‌نام می‌کنید و نام، شماره تماس، آدرس و ساعت کاری سالن را وارد می‌کنید.',
  },
  {
    step: 2,
    accent: 'plum',
    title: 'خدمات و پرسنل را وارد کنید',
    body: 'برای هر خدمت قیمت و مدت زمان می‌گذارید و مشخص می‌کنید هر پرسنل چه خدماتی و در چه ساعت‌هایی ارائه می‌دهد.',
  },
  {
    step: 3,
    accent: 'teal',
    title: 'لینک رزرو را منتشر کنید',
    body: 'گیلاس یک لینک اختصاصی برای سالن می‌سازد؛ آن را در اینستاگرام، واتساپ یا هرجای دیگر می‌گذارید و نوبت‌ها خودشان می‌آیند.',
  },
] as const;

export const FINAL_CTA = {
  title: 'سالن‌تان را از همین هفته روی گیلاس بیاورید',
  body: 'شماره موبایل‌تان را بگذارید تا برای یک دموی اختصاصی با شما تماس بگیریم و پنل سالن را با خدمات و پرسنل واقعی خودتان ببینید.',
} as const;

export const FOOTER = {
  about:
    'گیلاس یک وب‌اپلیکیشن مدیریت سالن زیبایی است: نوبت‌دهی آنلاین، تقویم رزرو، مدیریت پرسنل و خدمات، پرونده مشتری، پیامک خودکار و گزارش‌های مالی سالن.',
  columns: [
    {
      title: 'محصول',
      links: [
        { label: 'امکانات', href: '#features' },
        { label: 'صفحه رزرو مشتری', href: '#booking' },
        { label: 'پنل مدیریت', href: '#workspace' },
        { label: 'مسیر یک نوبت', href: '#lifecycle' },
      ],
    },
    {
      title: 'شروع کار',
      links: [
        { label: 'ساخت پنل سالن', href: ROUTES.signup },
        { label: 'درخواست دمو', href: '#demo' },
        { label: 'سؤال‌های متداول', href: '#faq' },
      ],
    },
  ],
} as const;
