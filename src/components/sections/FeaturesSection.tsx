import { Icon } from '@/components/ui/Icon';
import { IconTile, SectionHeading } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { FEATURES } from '@/content/features';

/**
 * Capability bento.
 *
 * Two "wide" cards anchor the grid (the two capabilities salon owners ask about
 * first: online booking and the money) while four regular cards fill in around
 * them. On mobile it degrades to a single readable column — not a squeezed
 * version of the desktop mosaic.
 */
export function FeaturesSection() {
  return (
    <section id="features" className="section-y">
      <div className="shell">
        <SectionHeading
          eyebrow="امکانات"
          title="هر چیزی که یک سالن برای اداره‌شدن لازم دارد، در یک پنل"
          description="گیلاس جای دفتر نوبت، گروه واتساپ، فایل اکسل حساب‌وکتاب و ماشین‌حساب کمیسیون را می‌گیرد. لازم نیست بین چند ابزار جابه‌جا شوید."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <li
              key={feature.id}
              data-reveal
              style={{ '--reveal-delay': `${(index % 3) * 80}ms` } as React.CSSProperties}
              className={cn(
                'group card flex flex-col gap-4 p-5 transition-[box-shadow,border-color,transform] duration-300',
                'hover:-translate-y-0.5 hover:border-primary-border hover:shadow-[var(--shadow-e3)]',
                feature.wide && 'lg:col-span-2',
              )}
            >
              <div className="flex items-start gap-3.5">
                <IconTile name={feature.icon} accent={feature.accent} />
                <div className="min-w-0">
                  <h3 className="text-h3 font-bold">{feature.title}</h3>
                </div>
              </div>

              <p className="text-[0.9375rem] leading-loose text-text-muted">{feature.body}</p>

              <ul
                className={cn(
                  'mt-auto flex flex-col gap-2 border-t border-border pt-4',
                  feature.wide && 'lg:grid lg:grid-cols-3 lg:gap-x-5',
                )}
              >
                {feature.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-[0.8125rem] text-text">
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
