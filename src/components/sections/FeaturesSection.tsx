import { Icon } from '@/components/ui/Icon';
import { IconTile, SectionHeading } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { FEATURES } from '@/content/features';
import { accentVars, accentWash } from '@/lib/accents';

/**
 * Capability bento.
 *
 * Two "wide" cards anchor the grid (the two capabilities salon owners ask about
 * first: online booking and the money) while four regular cards fill in around
 * them. On mobile it degrades to a single readable column — not a squeezed
 * version of the desktop mosaic.
 *
 * Colour: each card already carried its own accent on the icon tile. That
 * accent now also drives the card's top hairline, its hover border and its
 * hover shadow, so pointing at a card lights it in its own hue instead of the
 * same rose outline six times. Everything else on the card stays neutral —
 * the accent is an edge treatment, never a fill behind the body copy.
 */
export function FeaturesSection() {
  return (
    <section id="features" className="section-y relative overflow-hidden">
      {/* Two very faint washes, one warm and one cool, on opposite corners.
          They give the section a tinted field to sit in instead of flat page
          background, at a strength that never registers as "a coloured box". */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: [
            accentWash('plum', { strength: 6, size: '45% 40%', at: '92% 4%' }),
            accentWash('rose', { strength: 5, size: '50% 45%', at: '4% 96%' }),
          ].join(', '),
        }}
      />

      <div className="shell">
        <SectionHeading
          eyebrow="امکانات"
          accent="plum"
          title="هر چیزی که یک سالن برای اداره‌شدن لازم دارد، در یک پنل"
          description="گیلاس جای دفتر نوبت، گروه واتساپ، فایل اکسل حساب‌وکتاب و ماشین‌حساب کمیسیون را می‌گیرد. لازم نیست بین چند ابزار جابه‌جا شوید."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.id}
              data-reveal
              style={{
                ...accentVars(feature.accent),
                '--reveal-delay': `${(index % 3) * 80}ms`,
              } as React.CSSProperties}
              className={cn(
                'group card lift-accent relative isolate flex flex-col gap-4 overflow-hidden p-5',
                'hover:-translate-y-0.5',
                feature.wide && 'lg:col-span-2',
              )}
            >
              {/* Accent hairline across the top edge and a wash that fades up
                  from the inline-start corner on hover. Both are decorative and
                  sit behind the content. */}
              <span aria-hidden="true" className="rule-accent absolute inset-x-0 top-0 -z-10 h-px" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -z-10 size-48 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  insetInlineStart: '-3rem',
                  backgroundImage: `radial-gradient(circle, color-mix(in srgb, var(--accent-fg) 12%, transparent) 0%, transparent 70%)`,
                }}
              />

              <div className="flex items-start gap-3.5">
                <IconTile name={feature.icon} accent={feature.accent} />
                <div className="min-w-0">
                  <h3 className="text-h3 font-bold">{feature.title}</h3>
                </div>
              </div>

              <p className="text-[0.9375rem] leading-loose text-text-muted">{feature.body}</p>

              {/* The divider above the bullets is the card's accent fading out
                  at both ends, rather than a flat grey border. */}
              <span aria-hidden="true" className="rule-accent mt-auto block h-px" />

              <ul
                className={cn(
                  'flex flex-col gap-2',
                  feature.wide && 'lg:grid lg:grid-cols-3 lg:gap-x-5',
                )}
              >
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[0.8125rem] text-text">
                    {/* Check marks stay green everywhere on the page: green is
                        the "included / done" signal, not this card's identity. */}
                    <Icon
                      name="check"
                      size={14}
                      className="mt-1.5 shrink-0 text-status-done"
                    />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
