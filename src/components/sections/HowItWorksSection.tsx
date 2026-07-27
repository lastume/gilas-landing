import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { HOW_IT_WORKS, ROUTES } from '@/content/site';
import { ACCENTS } from '@/lib/accents';
import { toFa } from '@/lib/fa';

/**
 * Three setup steps.
 *
 * RTL detail: the connecting line runs from the first card (right) to the last
 * (left) via `inset-inline`, and the step arrows use the same `arrow` glyph as
 * every other forward affordance on the page, so direction is consistent.
 */
export function HowItWorksSection() {
  return (
    <section id="start" className="section-y bg-surface-muted/45">
      <div className="shell">
        <SectionHeading
          eyebrow="شروع کار"
          title="سه قدم تا اینکه نوبت‌ها خودشان بیایند"
          description="راه‌اندازی گیلاس کار یک بعدازظهر است، نه یک پروژه. بعد از آن فقط تقویم را نگاه می‌کنید."
        />

        <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
          {/* Connector, desktop only. Decorative. */}
          <span
            aria-hidden="true"
            className="absolute inset-inline-0 top-[2.15rem] hidden h-px bg-[linear-gradient(to_left,transparent,var(--color-primary-border),transparent)] md:block"
            style={{ insetInline: '12%' }}
          />

          {HOW_IT_WORKS.map((item, index) => (
            <li
              key={item.step}
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` } as React.CSSProperties}
              className="relative flex flex-col items-start gap-3.5 rounded-xl border border-border bg-surface p-5 shadow-[var(--shadow-e1)]"
            >
              {/* Step markers walk through three accents so the sequence has
                  visible progression instead of three identical badges. */}
              <span
                className="num grid size-10 place-items-center rounded-xl border text-base font-extrabold"
                style={{
                  color: ACCENTS[item.accent].fg,
                  backgroundColor: ACCENTS[item.accent].soft,
                  borderColor: ACCENTS[item.accent].border,
                }}
              >
                {toFa(item.step)}
              </span>
              <h3 className="text-h3 font-bold">{item.title}</h3>
              <p className="text-[0.9375rem] leading-loose text-text-muted">{item.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-center gap-3">
          <ButtonLink href={ROUTES.signup} size="lg" withArrow>
            همین حالا شروع کنید
          </ButtonLink>
          <p className="flex items-center gap-1.5 text-[0.8125rem] text-text-muted">
            <Icon name="clock" size={14} />
            برای ثبت‌نام فقط شماره موبایل و نام سالن لازم است.
          </p>
        </div>
      </div>
    </section>
  );
}
