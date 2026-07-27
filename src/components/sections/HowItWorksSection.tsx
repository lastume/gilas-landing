import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { HOW_IT_WORKS, ROUTES } from '@/content/site';
import { accentVars, accentWash } from '@/lib/accents';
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
    <section id="start" className="section-y relative overflow-hidden bg-surface-muted/45">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            accentWash('rose', { strength: 7, size: '50% 50%', at: '4% 0%' }),
            accentWash('teal', { strength: 7, size: '55% 55%', at: '100% 100%' }),
          ].join(', '),
        }}
      />

      <div className="shell relative">
        <SectionHeading
          eyebrow="شروع کار"
          accent="amber"
          title="سه قدم تا اینکه نوبت‌ها خودشان بیایند"
          description="راه‌اندازی گیلاس کار یک بعدازظهر است، نه یک پروژه. بعد از آن فقط تقویم را نگاه می‌کنید."
        />

        <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
          {/* Connector, desktop only. Decorative — and it walks through the same
              three hues as the step markers it joins, in reading order: rose is
              at the inline-start (right) edge where step one sits, teal at the
              inline-end where step three does. */}
          <span
            aria-hidden="true"
            className="absolute inset-inline-0 top-[2.15rem] hidden h-px md:block"
            style={{
              insetInline: '12%',
              backgroundImage:
                'linear-gradient(to left, transparent, var(--color-accent-rose-border) 18%, var(--color-accent-plum-border) 50%, var(--color-accent-teal-border) 82%, transparent)',
            }}
          />

          {HOW_IT_WORKS.map((item, index) => (
            <li
              key={item.step}
              data-reveal
              style={{
                ...accentVars(item.accent),
                '--reveal-delay': `${index * 90}ms`,
              } as React.CSSProperties}
              className="lift-accent relative flex flex-col items-start gap-3.5 overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--accent-border)_60%,var(--color-border))] bg-surface p-5 shadow-[var(--shadow-e1)]"
            >
              {/* Accent edge at the top of each card, so the three steps are
                  distinguishable at a glance from across the grid. */}
              <span aria-hidden="true" className="rule-accent absolute inset-x-0 top-0 h-0.5" />

              {/* Step markers walk through three accents so the sequence has
                  visible progression instead of three identical badges. */}
              <span
                className="tile-accent num grid size-10 place-items-center rounded-xl border border-[var(--accent-border)] text-base font-extrabold text-[var(--accent-fg)]"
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
