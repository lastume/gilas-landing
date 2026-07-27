'use client';

import { ButtonLink } from '@/components/ui/Button';
import { Eyebrow, IconTile, SampleDataBadge } from '@/components/ui/Section';
import { Icon } from '@/components/ui/Icon';
import { AppFrame } from '@/components/product/AppFrame';
import {
  CommissionCard,
  NewBookingCard,
  SmsCard,
} from '@/components/product/FloatingCards';
import { TodayDashboard } from '@/components/product/TodayDashboard';
import { HERO, ROUTES, VALUE_PROPS } from '@/content/site';
import { accentVars } from '@/lib/accents';
import { usePointerTilt } from '@/lib/hooks/usePointerTilt';

/**
 * Hero.
 *
 * Layout: centred copy over a layered product preview, mirroring the reference
 * rhythm. The preview sits on a CSS `perspective` stage with `preserve-3d`, so
 * the tilt is real 3D rather than a skew — and it costs ~1KB instead of a WebGL
 * runtime in the critical path.
 *
 * On touch devices and with `prefers-reduced-motion` the tilt is simply not
 * wired up; the composition is designed to look finished at rest, so nothing is
 * lost.
 */
export function HeroSection() {
  const { ref: stageRef } = usePointerTilt<HTMLDivElement>({ max: 5.5 });

  return (
    <section id="top" className="relative overflow-hidden pt-10 pb-14 sm:pt-14 lg:pb-20">
      {/* Ambient background. Two soft radial washes and a hairline grid — enough
          to lift the hero off the page without a blob-and-blur pile-up. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(120%_70%_at_50%_-10%,var(--color-primary-soft)_0%,transparent_62%)]" />
        <div className="absolute top-24 -start-24 size-[26rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-primary)_9%,transparent)_0%,transparent_70%)]" />
        {/* A cool counterweight on the opposite side keeps the hero from
            reading as a single flat pink wash. Kept under 8% so it never
            competes with the headline. */}
        <div className="absolute top-52 -end-28 size-[24rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-teal)_8%,transparent)_0%,transparent_70%)]" />
        {/* Plum low and to the inline-end, under the value strip. Three washes
            at 6–9% read as one softly-lit field rather than three blobs; the
            gradient-to-background below flattens whatever is left. */}
        <div className="absolute bottom-8 -end-16 size-[30rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-plum)_7%,transparent)_0%,transparent_70%)]" />
        <div className="absolute bottom-24 -start-32 size-[22rem] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--color-accent-amber)_6%,transparent)_0%,transparent_70%)]" />
        <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(to_bottom,transparent,var(--color-background)_85%)]" />
      </div>

      <div className="shell">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <div data-reveal>
            <Eyebrow>
              <Icon name="sparkle" size={13} />
              {HERO.eyebrow}
            </Eyebrow>
          </div>

          <h1 data-reveal style={{ '--reveal-delay': '60ms' } as React.CSSProperties} className="text-display">
            {HERO.titleLead}{' '}
            <span className="relative whitespace-nowrap text-primary-action">
              {HERO.titleAccent}
              {/* Hand-drawn underline keeps the accent from needing a heavy fill.
                  The stroke runs rose → plum → teal, which is the same order the
                  three setup steps and the section eyebrows walk through — the
                  page's supporting hues introduced in the first thing you read,
                  at a size where none of them can shout. */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute inset-x-0 -bottom-1 h-2.5 w-full"
              >
                <defs>
                  <linearGradient id="gilas-underline" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0%" stopColor="var(--color-accent-rose-border)" />
                    <stop offset="52%" stopColor="var(--color-accent-plum-border)" />
                    <stop offset="100%" stopColor="var(--color-accent-teal-border)" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 8.5C58 3.2 128 2.2 298 5.6"
                  fill="none"
                  stroke="url(#gilas-underline)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            {HERO.titleTail}
          </h1>

          <p
            data-reveal
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="text-lead max-w-2xl text-text-muted"
          >
            {HERO.description}
          </p>

          <div
            data-reveal
            style={{ '--reveal-delay': '180ms' } as React.CSSProperties}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <ButtonLink href={ROUTES.signup} size="lg" withArrow className="w-full sm:w-auto">
              {HERO.primaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.demo} variant="secondary" size="lg" className="w-full sm:w-auto">
              {HERO.secondaryCta}
            </ButtonLink>
          </div>

          <p
            data-reveal
            style={{ '--reveal-delay': '220ms' } as React.CSSProperties}
            className="text-[0.8125rem] text-text-muted"
          >
            بدون نصب نرم‌افزار · روی موبایل و کامپیوتر · مناسب سالن‌های کوچک و بزرگ
          </p>
        </div>

        {/* ---------------- Layered product preview ---------------- */}
        <div
          className="relative mt-12 sm:mt-16"
          data-reveal
          style={{ '--reveal-delay': '260ms' } as React.CSSProperties}
        >
          {/* max-w-4xl rather than 5xl: the narrower panel leaves a real gutter
              for the floating cards to sit in, so they overlap the mockup by a
              sliver instead of covering its content. */}
          <div
            ref={stageRef}
            className="relative mx-auto max-w-4xl [perspective:1600px]"
          >
            <div
              className="relative transition-transform duration-500 ease-[var(--ease-out-soft)] [transform-style:preserve-3d]"
              style={{
                transform:
                  'rotateX(var(--tilt-x, 0deg)) rotateY(var(--tilt-y, 0deg))',
              }}
            >
              {/* Stacked "sheets" behind the panel imply more of the app without
                  drawing a second full mockup. */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 -top-3 h-full rounded-2xl border border-border bg-surface/60"
                style={{ transform: 'translateZ(-40px)' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-4 -top-1.5 h-full rounded-2xl border border-border bg-surface/80"
                style={{ transform: 'translateZ(-20px)' }}
              />

              <AppFrame label="داشبورد سالن" decorative>
                <TodayDashboard />
              </AppFrame>

              {/* Floating moments. Offsets are kept inside the shell gutter so
                  the cards never get clipped by the section, and they start
                  below the frame's chrome so the URL bar and sample-data badge
                  stay readable. Hidden below `md`, where they would crowd the
                  panel; the same information appears in the sections below. */}
              <div aria-hidden="true" className="hidden md:block">
                <NewBookingCard
                  depth={1.5}
                  delay={0}
                  className="top-20 -start-4 lg:-start-16 xl:-start-36"
                />
                <SmsCard
                  depth={1.15}
                  delay={900}
                  className="-bottom-6 -start-2 lg:-start-12 xl:-start-32"
                />
                <CommissionCard
                  depth={1.35}
                  delay={1800}
                  className="top-44 -end-4 lg:-end-16 xl:-end-36"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center md:hidden">
            <SampleDataBadge />
          </div>
        </div>

        {/* ---------------- Value strip ----------------
            Replaces the reference layout's partner-logo row: we have no verified
            customers or partners, so this slot carries product facts instead. */}
        <ul className="mt-14 grid gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop, index) => (
            /* Each value prop carries a different supporting accent, so the
               strip reads as four distinct facts rather than one repeated
               motif. All four clear 4.5:1 on their own tint. The accent now
               reaches past the icon into the card's own border and its hover
               lift, which is what makes the row read as four colours rather
               than four grey boxes with a coloured square in each. */
            <li
              key={prop.id}
              data-reveal
              style={{
                ...accentVars(prop.accent),
                '--reveal-delay': `${index * 70}ms`,
              } as React.CSSProperties}
              className="lift-accent relative flex items-start gap-3 overflow-hidden rounded-xl border border-[color-mix(in_srgb,var(--accent-border)_55%,var(--color-border))] bg-surface/70 p-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  backgroundImage: `linear-gradient(200deg, color-mix(in srgb, var(--accent-fg) 6%, transparent) 0%, transparent 55%)`,
                }}
              />
              <IconTile name={prop.icon} accent={prop.accent} size={18} box="size-9" />
              <span className="min-w-0">
                <span className="block text-sm font-bold text-heading">{prop.title}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-text-muted">
                  {prop.body}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
