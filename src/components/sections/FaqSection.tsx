import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { FAQ } from '@/content/features';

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
    <section id="faq" className="section-y">
      <div className="shell">
        <SectionHeading
          eyebrow="سؤال‌های متداول"
          title="چیزهایی که مدیران سالن بیشتر می‌پرسند"
          description="اگر جواب سؤال‌تان اینجا نبود، در بخش پایین شماره‌تان را بگذارید تا تماس بگیریم."
        />

        <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-2.5">
          {FAQ.map((item, index) => (
            <details
              key={item.q}
              name="gilas-faq"
              data-reveal
              style={{ '--reveal-delay': `${Math.min(index, 4) * 60}ms` } as React.CSSProperties}
              className="group card overflow-hidden px-0 py-0 transition-[border-color,box-shadow] duration-200 open:border-primary-border open:shadow-[var(--shadow-e2)]"
            >
              <summary
                className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-start [&::-webkit-details-marker]:hidden"
              >
                <Icon
                  name="chevron"
                  size={18}
                  className="shrink-0 text-primary-action transition-transform duration-200 group-open:rotate-180"
                />
                <h3 className="flex-1 text-[0.9375rem] font-bold text-heading sm:text-base">
                  {item.q}
                </h3>
              </summary>
              <div className="border-t border-border px-4 py-3.5 ps-[3.4rem]">
                <p className="text-[0.9375rem] leading-loose text-text-muted">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
