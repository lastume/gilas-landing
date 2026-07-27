import { AppFrame } from '@/components/product/AppFrame';
import { SmsCenter } from '@/components/product/SmsCenter';
import { ButtonLink } from '@/components/ui/Button';
import { DemoRequestForm } from '@/components/ui/DemoRequestForm';
import { Icon } from '@/components/ui/Icon';
import { Eyebrow } from '@/components/ui/Section';
import { FINAL_CTA, ROUTES } from '@/content/site';

/**
 * Closing section: the strongest CTA on the page, paired with one last product
 * preview (the SMS module) so the final impression is of a working tool rather
 * than a marketing panel.
 */
export function FinalCtaSection() {
  return (
    <section id="demo" className="section-y">
      <div className="shell">
        <div className="relative overflow-hidden rounded-3xl border border-primary-border/70 bg-surface shadow-[var(--shadow-e2)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_80%_at_100%_0%,var(--color-primary-soft)_0%,transparent_60%)]"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 lg:p-14">
            <div className="flex flex-col items-start gap-5" data-reveal>
              <Eyebrow>
                <Icon name="sparkle" size={13} />
                درخواست دمو
              </Eyebrow>

              <h2 className="text-h2">{FINAL_CTA.title}</h2>
              <p className="text-lead text-text-muted">{FINAL_CTA.body}</p>

              <DemoRequestForm />

              <div className="flex w-full flex-col items-start gap-3 border-t border-border pt-5">
                <p className="text-[0.8125rem] text-text-muted">
                  ترجیح می‌دهید خودتان شروع کنید؟
                </p>
                <ButtonLink href={ROUTES.signup} variant="secondary" withArrow>
                  ساخت پنل سالن
                </ButtonLink>
              </div>
            </div>

            <div data-reveal style={{ '--reveal-delay': '120ms' } as React.CSSProperties}>
              <AppFrame url="gilas.app/panel/sms" label="تنظیمات پیامک" decorative>
                <SmsCenter />
              </AppFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
