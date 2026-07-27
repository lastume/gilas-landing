'use client';

import { useId, useRef, useState } from 'react';
import { AppFrame } from '@/components/product/AppFrame';
import { RevenueReport, StaffPayouts } from '@/components/product/RevenueReport';
import { WeekCalendar } from '@/components/product/WeekCalendar';
import { SectionHeading } from '@/components/ui/Section';
import { accentVars, accentWash, type AccentName } from '@/lib/accents';
import { cn } from '@/lib/cn';

/**
 * Three views of the manager's panel behind a real tab interface.
 *
 * Tabs follow the WAI-ARIA tabs pattern: `role="tablist"` with arrow-key /
 * Home / End navigation, a single tab in the tab order, and `aria-controls`
 * wiring each tab to its panel. Inactive panels are unmounted so their DOM (and
 * the calendar's grid work) never costs anything until asked for.
 */

/**
 * Each tab takes the accent its subject already has in the features grid —
 * plum for the calendar, green for the money, teal for staff — so a panel is
 * the same colour wherever the page talks about it. White on all three clears
 * 5.3:1, and the selected tab is still marked by `aria-selected`, weight and
 * elevation as well as by hue.
 */
const TABS = [
  {
    id: 'calendar',
    accent: 'plum',
    label: 'تقویم هفتگی',
    caption: 'نوبت‌های هفته، تفکیک‌شده بر اساس پرسنل',
    description:
      'کل هفته را یک‌جا می‌بینید و با یک کلیک فقط نوبت‌های یک پرسنل را جدا می‌کنید. نوبت‌های لغوشده و عدم‌حضور هم می‌مانند تا در گزارش‌ها گم نشوند.',
  },
  {
    id: 'revenue',
    accent: 'green',
    label: 'گزارش درآمد',
    caption: 'از درآمد کل تا درآمد خالص سالن',
    description:
      'درآمد کل، سهم پرسنل، هزینه‌ها و درآمد خالص روی یک صفحه. تفکیک نقدی، کارت‌خوان و آنلاین هم هست تا مغایرت مالی سریع پیدا شود.',
  },
  {
    id: 'payouts',
    accent: 'teal',
    label: 'صورت‌حساب پرسنل',
    caption: 'کمیسیون هر نفر، بدون ماشین‌حساب',
    description:
      'برای هر پرسنل درآمد ایجادشده، درصد کمیسیون، سهم خودش و سهم سالن محاسبه می‌شود؛ آخر ماه فقط پرداخت می‌کنید.',
  },
] as const satisfies readonly {
  id: string;
  accent: AccentName;
  label: string;
  caption: string;
  description: string;
}[];

type TabId = (typeof TABS)[number]['id'];

export function WorkspaceSection() {
  const uid = useId();
  const [active, setActive] = useState<TabId>('calendar');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const activeTab = TABS.find((t) => t.id === active)!;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const index = TABS.findIndex((t) => t.id === active);
    let next = index;

    // In RTL, ArrowLeft moves *forward* through the tab list.
    if (event.key === 'ArrowLeft') next = (index + 1) % TABS.length;
    else if (event.key === 'ArrowRight') next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TABS.length - 1;
    else return;

    event.preventDefault();
    const target = TABS[next]!;
    setActive(target.id);
    tabRefs.current[target.id]?.focus();
  }

  return (
    <section id="workspace" className="section-y relative overflow-hidden">
      {/* The wash follows the selected tab, so switching panels shifts the whole
          section's temperature a little. It is the largest single use of colour
          on the page and still only 7% — a tint on the background, not a fill. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-[background-image] duration-500"
        style={{
          backgroundImage: [
            accentWash(activeTab.accent, { strength: 7, size: '60% 45%', at: '50% 0%' }),
            accentWash('rose', { strength: 5, size: '45% 40%', at: '0% 90%' }),
          ].join(', '),
        }}
      />

      <div className="shell">
        <SectionHeading
          eyebrow="پنل مدیریت"
          accent="green"
          title="پنلی که آخر شب، دو دقیقه‌ای جواب می‌دهد"
          description="لازم نیست حسابدار یا اپراتور باشید. تقویم، درآمد و صورت‌حساب پرسنل هر سه در یک زبان ساده نوشته شده‌اند."
        />

        <div className="mt-10 flex flex-col gap-5" data-reveal>
          <div
            role="tablist"
            aria-label="نمای پنل مدیریت"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 rounded-xl border border-border bg-surface p-1.5 shadow-[var(--shadow-e1)] sm:inline-flex sm:self-center"
          >
            {TABS.map((tab) => {
              const selected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  role="tab"
                  type="button"
                  id={`${uid}-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`${uid}-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  style={accentVars(tab.accent)}
                  className={cn(
                    'min-h-11 flex-1 rounded-lg px-4 text-[0.875rem] font-semibold transition-colors duration-200 sm:flex-none',
                    selected
                      ? 'shadow-accent-strong bg-[var(--accent-fg)] text-text-inverse'
                      : 'tile-accent-hover text-text hover:text-[var(--accent-fg)]',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${uid}-panel-${active}`}
            aria-labelledby={`${uid}-tab-${active}`}
            tabIndex={0}
            className="flex flex-col gap-4 rounded-xl"
          >
            <p className="mx-auto max-w-2xl text-center text-[0.9375rem] leading-loose text-text-muted">
              {activeTab.description}
            </p>

            <AppFrame url="gilas.app/panel" label={activeTab.caption}>
              {active === 'calendar' ? <WeekCalendar /> : null}
              {active === 'revenue' ? <RevenueReport /> : null}
              {active === 'payouts' ? <StaffPayouts /> : null}
            </AppFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
