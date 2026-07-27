import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { FAQ } from '@/content/features';
import { accentVars, accentWash, cycleAccent } from '@/lib/accents';
import { cn } from '@/lib/cn';

/**
 * FAQ.
 *
 * Built on native `<details>`/`<summary>`: keyboard operation, the expanded
 * state, and screen-reader semantics all come from the platform for free — no
 * ARIA bookkeeping, no JS, and it works before hydration. The chevron rotates
 * via the `[open]` attribute.
 *
 * `name` groups them into an exclusive accordion in browsers that support it and
 * degrades to independent disclosures elsewhere.
 */
export function FaqSection() {
  return (
    <section id="faq" className="section-y relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: [
            accentWash('plum', { strength: 6, size: '45% 40%', at: '0% 8%' }),
            accentWash('teal', { strength: 5, size: '45% 40%', at: '100% 92%' }),
          ].join(', '),
        }}
      />

      <div className="shell">
        <SectionHeading
          eyebrow="سؤال‌های متداول"
          accent="rose"
          title="چیزهایی که مدیران سالن بیشتر می‌پرسند"
          description="اگر جواب سؤال‌تان اینجا نبود، در بخش پایین شماره‌تان را بگذارید تا تماس بگیریم."
        />

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-2.5">
          {FAQ.map((item, index) => {
            /* Rows take rose → plum → teal in turn. A fixed three-hue cycle,
               not eight different colours: it gives the column a rhythm and
               keeps each row's chevron tile distinct from its neighbours'
               without the list turning into a colour chart. */
            const accent = cycleAccent(index);
            return (
              <details
                key={item.q}
                name="gilas-faq"
                data-reveal
                style={{
                  ...accentVars(accent),
                  '--reveal-delay': `${Math.min(index, 4) * 60}ms`,
                } as React.CSSProperties}
                className="group card overflow-hidden px-0 py-0 transition-[border-color,box-shadow] duration-200 open:border-[var(--accent-border)] open:shadow-[var(--shadow-e2)]"
              >
                <summary
                  className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-start [&::-webkit-details-marker]:hidden"
                >
                  {/* Closed: accent glyph on its own soft tint (≥4.58:1).
                      Open: the tile inverts to a solid accent fill with a white
                      glyph (≥5.3:1), which marks the open row by fill as well as
                      by the rotation and the platform's own `[open]` state. */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid size-8 shrink-0 place-items-center rounded-lg border transition-colors duration-200',
                      'border-[var(--accent-border)] text-[var(--accent-fg)]',
                      'tile-accent group-open:bg-[var(--accent-fg)] group-open:bg-none group-open:text-white',
                    )}
                  >
                    <Icon
                      name="chevron"
                      size={16}
                      className="transition-transform duration-200 group-open:rotate-180"
                    />
                  </span>
                  <h3 className="flex-1 text-[0.9375rem] font-bold text-heading sm:text-base">
                    {item.q}
                  </h3>
                </summary>
                {/* The divider between question and answer is the row's own
                    accent fading out at both ends, in place of a flat border. */}
                <span aria-hidden="true" className="rule-accent block h-px" />
                <div className="px-4 py-3.5 ps-[3.4rem]">
                  <p className="text-[0.9375rem] leading-loose text-text-muted">{item.a}</p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
