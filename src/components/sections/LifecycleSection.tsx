'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { LIFECYCLE_STAGES } from '@/content/lifecycle';
import { toFa } from '@/lib/fa';
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/hooks/useMediaFlags';

/**
 * "The path of one appointment" — the page's interactive 3D moment.
 *
 * Loading strategy, in order:
 *  1. The section always renders its full text content and a CSS fallback
 *     diagram. Nothing here depends on JS or WebGL.
 *  2. An IntersectionObserver waits until the section is close to the viewport.
 *  3. A WebGL capability probe and a `prefers-reduced-motion` check run.
 *  4. Only then is the `three` + `@react-three/fiber` chunk fetched
 *     (`next/dynamic`, `ssr: false`), so none of it is in the critical path.
 *
 * If any check fails — no WebGL, reduced motion, or the chunk fails to load —
 * the fallback diagram simply stays. It is a designed state, not an error state.
 *
 * Accessibility: the canvas is inert and `aria-hidden`. The stage list below is
 * the real control: a keyboard-navigable tab set that drives both the 3D scene
 * and the fallback, with the active stage's description in a live region.
 */

const LifecycleScene = dynamic(() => import('@/components/three/LifecycleScene'), {
  ssr: false,
  loading: () => null,
});

export function LifecycleSection() {
  const [active, setActive] = useState(0);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion = usePrefersReducedMotion();
  /* Below `lg` the stage box is narrow enough that the deck needs a tighter
     spread and a longer lens to keep all five cards inside the frame. */
  const compact = !useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || reducedMotion) return;
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();

        // Probe for a real context before pulling ~150KB of renderer.
        const { hasWebGL } = await import('@/components/three/cardAssets');
        if (hasWebGL()) setShouldLoad3D(true);
      },
      { rootMargin: '250px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const stage = LIFECYCLE_STAGES[active]!;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    let next = active;
    // RTL: ArrowLeft advances.
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown')
      next = (active + 1) % LIFECYCLE_STAGES.length;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp')
      next = (active - 1 + LIFECYCLE_STAGES.length) % LIFECYCLE_STAGES.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = LIFECYCLE_STAGES.length - 1;
    else return;

    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="lifecycle" className="section-y relative overflow-hidden">
      {/* Two very low-opacity washes — rose from below, teal from the inline-end
          corner — so the section reads slightly cooler than its neighbours
          without putting a saturated block behind the text. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(80%_60%_at_50%_100%,var(--color-primary-subtle)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_8%_12%,color-mix(in_srgb,var(--color-accent-teal)_7%,transparent)_0%,transparent_70%)]"
      />

      <div className="shell">
        <SectionHeading
          eyebrow="مسیر یک نوبت"
          accent="plum"
          title="از لحظه‌ای که مشتری لینک را باز می‌کند تا وقتی سهم‌ها حساب می‌شود"
          description="در گیلاس این پنج مرحله به هم وصل‌اند. لازم نیست چیزی را دوباره جایی وارد کنید — یک نوبت، یک بار ثبت می‌شود و خودش تا گزارش مالی جلو می‌رود."
        />

        <div
          ref={sectionRef}
          className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center"
        >
          {/* ------------------------- Stage / fallback ------------------------ */}
          {/* The stage box takes the active stage's hue: its border, its
              backdrop and its caption all shift as you walk the five steps, so
              the frame agrees with whatever card is facing you. Every value is
              a low-percentage mix, and the text on top stays on the near-white
              end of it (heading is ≥16:1 on all five). */}
          <div
            data-reveal
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border transition-[background-image,border-color] duration-500 sm:aspect-[16/11] lg:aspect-[4/3]"
            style={{
              borderColor: `color-mix(in srgb, ${stage.color} 26%, var(--color-border))`,
              backgroundImage: [
                `radial-gradient(70% 55% at 50% 108%, color-mix(in srgb, ${stage.color} 11%, transparent) 0%, transparent 72%)`,
                `linear-gradient(to bottom, var(--color-surface) 0%, color-mix(in srgb, ${stage.color} 4%, var(--color-surface)) 100%)`,
              ].join(', '),
            }}
          >
            {/* Fallback diagram. Sits underneath the canvas: it is what a
                non-WebGL or reduced-motion visitor sees, and it also fills the
                reserved box while the 3D chunk loads, so there is no CLS. */}
            <FallbackDiagram active={active} onSelect={setActive} hidden={shouldLoad3D} />

            {shouldLoad3D ? (
              <div className="absolute inset-0">
                <LifecycleScene active={active} onSelect={setActive} compact={compact} />
              </div>
            ) : null}

            {/* `text-text` rather than `text-text-muted`: the tinted backdrop
                behind this line moves with the active stage, and the darker ink
                keeps it at ≥6.9:1 on all five instead of hovering at the 4.5
                threshold on the rose one. */}
            <p className="absolute inset-x-3 bottom-3 text-center text-[0.6875rem] text-text">
              {shouldLoad3D
                ? 'کارت‌ها را بکشید یا روی مرحله‌ها بزنید'
                : 'برای دیدن هر مرحله، روی آن بزنید'}
            </p>
          </div>

          {/* ------------------------------ Controls -------------------------- */}
          <div className="flex flex-col gap-4" data-reveal style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
            <div
              role="tablist"
              aria-label="مرحله‌های مسیر یک نوبت"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="flex flex-col gap-1.5"
            >
              {LIFECYCLE_STAGES.map((item, index) => {
                const selected = index === active;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    role="tab"
                    type="button"
                    id={`lifecycle-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls="lifecycle-panel"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(index)}
                    /* Each row carries its stage's own accent, so the control
                       list and the deck are colour-matched: the number badge
                       here is the same hue as that card's spine in the 3D
                       scene. Selection is still signalled by weight, border and
                       background as well as colour. */
                    className={cn(
                      'flex min-h-14 items-center gap-3 rounded-xl border px-3.5 text-start transition-colors duration-200',
                      selected
                        ? 'shadow-accent'
                        : 'border-transparent hover:bg-[var(--hover-tint)]',
                    )}
                    /* Unselected rows still declare their accent so the hover
                       tint is the stage's own hue rather than a neutral grey —
                       a 4% mix, well under anything that could be mistaken for
                       the selected state (8% plus a border and a filled badge). */
                    style={
                      selected
                        ? {
                            '--accent-fg': item.color,
                            borderColor: `color-mix(in srgb, ${item.color} 38%, transparent)`,
                            backgroundColor: `color-mix(in srgb, ${item.color} 8%, var(--color-surface))`,
                          } as React.CSSProperties
                        : ({
                            '--hover-tint': `color-mix(in srgb, ${item.color} 4%, var(--color-surface))`,
                          } as React.CSSProperties)
                    }
                  >
                    <span
                      className="num grid size-8 shrink-0 place-items-center rounded-lg text-[0.8125rem] font-bold transition-colors duration-200"
                      /* Unselected uses the accent's own soft tint (4.58–5.98:1
                         with the accent as text). Mixing the accent into
                         surface-muted at 12% instead measured only 4.07–4.39:1,
                         which fails AA — and `color-mix()` is a blind spot for
                         automated checkers, so it has to be reasoned about
                         rather than left to the linter. */
                      style={
                        selected
                          ? { backgroundColor: item.color, color: '#fff' }
                          : { backgroundColor: item.soft, color: item.color }
                      }
                    >
                      {toFa(item.index)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block truncate text-[0.9375rem] font-bold"
                        style={{ color: selected ? item.color : 'var(--color-heading)' }}
                      >
                        {item.title}
                      </span>
                      <span className="block truncate text-[0.75rem] text-text-muted">
                        {item.short}
                      </span>
                    </span>
                    <Icon
                      name={item.icon}
                      size={18}
                      className="shrink-0"
                      style={{ color: selected ? item.color : 'var(--color-placeholder)' }}
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id="lifecycle-panel"
              aria-labelledby={`lifecycle-tab-${stage.id}`}
              aria-live="polite"
              className="card border-s-4 p-4 transition-[background-image,border-color] duration-300"
              style={{
                /* Shorthand first: React writes these in insertion order, so a
                   `borderColor` placed after the longhand would wipe it out. */
                borderColor: `color-mix(in srgb, ${stage.color} 24%, var(--color-border))`,
                borderInlineStartColor: stage.color,
                /* The document is RTL, so `to left` runs from the inline-start
                   (coloured) edge inward — the tint sits under the spine. */
                backgroundImage: `linear-gradient(to left, color-mix(in srgb, ${stage.color} 7%, var(--color-surface)) 0%, var(--color-surface) 60%)`,
              }}
            >
              <p className="text-[0.9375rem] leading-loose text-text">{stage.body}</p>
            </div>
          </div>
        </div>

        {/* Every stage in plain prose, so the whole story is available to search
            engines and to anyone who never reaches the interactive control. */}
        <ol className="sr-only">
          {LIFECYCLE_STAGES.map((item) => (
            <li key={item.id}>
              {item.title} — {item.body}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * Non-WebGL rendition of the same five stages: a CSS coverflow deck mirroring
 * the WebGL layout so both versions read the same way.
 *
 * Like the 3D deck, every card keeps a distinct slot: X grows monotonically
 * with the offset while Z recedes, so no two cards — including the last two —
 * ever land on top of one another. None are hidden; distant cards fade but stay
 * separated, and each keeps its accent spine visible.
 *
 * Uses only `transform`/`opacity`, so it is cheap everywhere, and it is a
 * legitimate design in its own right rather than an apology for a missing
 * canvas.
 */
function FallbackDiagram({
  active,
  onSelect,
  hidden,
}: {
  active: number;
  onSelect: (index: number) => void;
  hidden: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'absolute inset-0 grid place-items-center transition-opacity duration-500',
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
      style={{ perspective: '1200px' }}
    >
      <div className="relative h-full w-full [transform-style:preserve-3d]">
        {LIFECYCLE_STAGES.map((stage, index) => {
          const offset = index - active;
          const dist = Math.abs(offset);
          const isActive = offset === 0;
          /* Same half-compensation as the WebGL deck: keeps the active card near
             the middle while stopping the fan from piling up on one side at the
             first and last stage. */
          const centroid = (LIFECYCLE_STAGES.length - 1) / 2 - active;
          const shifted = offset - centroid * 0.5;
          return (
            <button
              key={stage.id}
              type="button"
              tabIndex={-1}
              onClick={() => onSelect(index)}
              /* Centred with `inset-x-0` + `mx-auto` rather than
                 `start-1/2` + `translateX(-50%)`: `start` is direction-aware
                 but `translate` is physical, so the two do not compose in RTL
                 and the stack drifts off to one side. */
              className="absolute inset-x-0 top-1/2 mx-auto w-[min(16rem,60%)] overflow-hidden rounded-xl border text-start transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-out-soft)]"
              style={{
                /* Fully opaque, exactly like the WebGL deck. Depth is carried by
                   a background tint, scale and offset rather than by fading —
                   translucent cards stacked on a near-white page turned into
                   mush, and every card has to stay readable. */
                backgroundColor: isActive
                  ? 'var(--color-surface)'
                  : `color-mix(in srgb, var(--color-surface-muted) ${Math.min(70, dist * 26)}%, var(--color-surface))`,
                borderColor: isActive ? stage.color : 'var(--color-border-strong)',
                boxShadow: isActive ? 'var(--shadow-e4)' : 'var(--shadow-e2)',
                zIndex: 20 - dist,
                transform: [
                  `translate3d(${shifted * 30}%, calc(-50% + ${offset * 12}px), ${-dist * 55}px)`,
                  `rotateY(${offset * -10}deg)`,
                  `scale(${1 - dist * 0.045})`,
                ].join(' '),
              }}
            >
              {/* Accent spines on both edges, matching the 3D cards: whichever
                  side a card's neighbour leaves exposed, its colour shows. */}
              <span
                aria-hidden="true"
                className="absolute inset-y-0 start-0 w-1.5"
                style={{ backgroundColor: stage.color }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 end-0 w-1.5"
                style={{ backgroundColor: stage.color }}
              />
              <span className="block p-3.5 px-5">
                <span className="flex items-center gap-2.5">
                  <span
                    className="num grid size-7 shrink-0 place-items-center rounded-lg text-[0.75rem] font-bold text-white"
                    style={{ backgroundColor: stage.color }}
                  >
                    {toFa(stage.index)}
                  </span>
                  <span className="truncate text-[0.8125rem] font-bold text-heading">
                    {stage.title}
                  </span>
                </span>
                <span
                  className="mt-1.5 block text-[0.75rem] font-medium"
                  style={{ color: stage.color }}
                >
                  {stage.short}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
