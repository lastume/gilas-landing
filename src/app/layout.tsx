import type { Metadata, Viewport } from 'next';
import { SITE_DESCRIPTION as DESCRIPTION, SITE_TITLE as TITLE, SITE_URL } from '@/lib/seo';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: '%s | گیلاس',
  },
  description: DESCRIPTION,
  applicationName: 'گیلاس',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: 'گیلاس',
    url: '/',
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#fcfafb',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Structured data. Deliberately free of `aggregateRating`, `review` and
 * `offers`: no verified ratings, testimonials or public pricing exist, and
 * inventing them in markup would be as wrong as inventing them on the page.
 */
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'گیلاس',
  alternateName: 'Gilas',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'نرم‌افزار مدیریت سالن زیبایی',
  operatingSystem: 'Web',
  inLanguage: 'fa-IR',
  url: SITE_URL,
  description: DESCRIPTION,
  featureList: [
    'نوبت‌دهی آنلاین با لینک اختصاصی سالن',
    'تقویم روزانه و هفتگی رزروها',
    'مدیریت پرسنل، ساعت کاری و مرخصی',
    'محاسبه کمیسیون پرسنل',
    'پرونده مشتری و مدیریت بدهی',
    'پیامک تأیید و یادآوری نوبت',
    'گزارش درآمد و روش‌های پرداخت',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* The single self-hosted variable font is the page's only blocking
            asset worth prioritising — preloading it removes the swap flash.
            This href must match the `url()` in globals.css byte for byte, or
            the browser fetches the font twice. */}
        <link
          rel="preload"
          href="/fonts/Vazirmatn-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          // Static, developer-authored JSON — no user input reaches this string.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
