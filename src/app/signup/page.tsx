import type { Metadata } from 'next';
import Link from 'next/link';
import { Logo } from '@/components/layout/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { accentWash } from '@/lib/accents';
import { SignupForm } from './SignupForm';

export const metadata: Metadata = {
  title: 'ساخت پنل سالن',
  description:
    'ثبت‌نام در گیلاس با شماره موبایل و نام سالن. نمونه اولیه مرحله ثبت‌نام مدیر سالن.',
  robots: { index: false, follow: true },
};

/**
 * Prototype sign-up step.
 *
 * The production platform (authentication, panel, SMS gateway) is out of scope
 * for this task, so rather than pointing the page's primary CTA at a dead link
 * this route implements the first step of Feature 1.1 — mobile number plus salon
 * name — and states plainly, above the fold, that no account is created yet.
 *
 * `robots: noindex` keeps a placeholder out of search results.
 */
export default function SignupPage() {
  return (
    <main className="relative flex min-h-dvh flex-col">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(100%_60%_at_50%_0%,var(--color-primary-soft)_0%,transparent_65%)]"
      />
      {/* Same two-hue treatment as the landing page's sections, so arriving
          here from a CTA does not feel like leaving the product. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: [
            accentWash('teal', { strength: 7, size: '55% 45%', at: '4% 30%' }),
            accentWash('plum', { strength: 6, size: '50% 45%', at: '100% 70%' }),
          ].join(', '),
        }}
      />

      <header className="shell flex h-18 items-center">
        <Link href="/" className="rounded-lg" aria-label="گیلاس — بازگشت به صفحه اصلی">
          <Logo />
        </Link>
      </header>

      <div className="shell flex flex-1 items-start justify-center pb-16 pt-4 sm:pt-8">
        <div className="w-full max-w-md">
          <div className="card p-6 sm:p-8">
            <h1 className="text-h2">ساخت پنل سالن</h1>
            <p className="mt-3 text-[0.9375rem] leading-loose text-text-muted">
              برای شروع فقط شماره موبایل و نام سالن لازم است. بعد از ثبت‌نام، خدمات و پرسنل را
              وارد می‌کنید و لینک اختصاصی سالن‌تان ساخته می‌شود.
            </p>

            <p className="mt-4 flex items-start gap-2 rounded-lg border border-primary-border bg-primary-subtle p-3 text-[0.8125rem] leading-relaxed text-text">
              <Icon name="shield" size={16} className="mt-0.5 shrink-0 text-primary-action" />
              <span>
                <strong className="block font-semibold text-primary-hover">
                  این صفحه یک نمونه اولیه است.
                </strong>
                سامانه ثبت‌نام و ارسال کد تأیید هنوز فعال نیست؛ حسابی ساخته نمی‌شود و پیامکی
                ارسال نمی‌شود.
              </span>
            </p>

            <div className="mt-6">
              <SignupForm />
            </div>
          </div>

          <div className="mt-5 flex justify-center">
            <ButtonLink href="/#demo" variant="ghost">
              ترجیح می‌دهم اول دمو ببینم
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}
