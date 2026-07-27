import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Open Graph card, rasterised once at build time (static export supports this).
 *
 * Satori cannot read woff2, so the build loads the TTF from `_assets` — a
 * build-only file that is never served to visitors. The card is deliberately
 * plain: brand mark, product name, and one factual line of what Gilas does.
 */

/** Required by `output: export` — the PNG is rendered once at build time. */
export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'گیلاس — پنل مدیریت سالن زیبایی';

export default async function OpengraphImage() {
  const font = await readFile(join(process.cwd(), 'src/app/_assets/Vazirmatn-Bold.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px 88px',
          background: 'linear-gradient(135deg, #FDF5F7 0%, #FCEAEF 55%, #FFFFFF 100%)',
          fontFamily: 'Vazirmatn',
          direction: 'rtl',
        }}
      >
        {/* Brand mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 22,
              background: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #F3B7C8',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 34 34">
              <path
                d="M17.2 8.6c-1.9 2.6-3.4 5-4.3 7.1m4.3-7.1c1.9 2.5 3.6 4.8 4.7 6.8"
                stroke="#A6254A"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="12.3" cy="20.1" r="4.4" fill="#DE3163" />
              <circle cx="21.8" cy="19.3" r="5" fill="#C82C59" />
            </svg>
          </div>
          <div style={{ display: 'flex', fontSize: 46, color: '#1F181B' }}>گیلاس</div>
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 44,
            fontSize: 68,
            lineHeight: 1.32,
            color: '#1F181B',
            maxWidth: 940,
          }}
        >
          مدیریت سالن زیبایی، از نوبت تا حساب
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 28,
            fontSize: 33,
            lineHeight: 1.6,
            color: '#6F6065',
            maxWidth: 900,
          }}
        >
          نوبت‌دهی آنلاین، تقویم رزرو، مدیریت پرسنل و کمیسیون، پرونده مشتری، پیامک خودکار و
          گزارش‌های مالی سالن — در یک پنل.
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 'auto',
            gap: 14,
            fontSize: 26,
            color: '#C82C59',
          }}
        >
          <span>بدون نصب نرم‌افزار</span>
          <span style={{ color: '#F3B7C8' }}>•</span>
          <span>روی موبایل و کامپیوتر</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Vazirmatn', data: font, style: 'normal', weight: 700 }],
    },
  );
}
