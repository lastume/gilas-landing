'use client';

import { useId, useRef, useState } from 'react';
import { AppFrame } from '@/components/product/AppFrame';
import { RevenueReport, StaffPayouts } from '@/components/product/RevenueReport';
import { WeekCalendar } from '@/components/product/WeekCalendar';
import { SectionHeading } from '@/components/ui/Section';
import { cn } from '@/lib/cn';

/**
 * Three views of the manager's panel behind a real tab interface.
 *
 * Tabs follow the WAI-ARIA tabs pattern: `role="tablist"` with arrow-key /
 * Home / End navigation, a single tab in the tab order, and `aria-controls`
 * wiring each tab to its panel. Inactive panels are unmounted so their DOM (and
 * the calendar's grid work) never costs anything until asked for.
 */

const TABS = [
  {
    id: 'calendar',
    label: 'تقویم هفتگی',
    caption: 'نوبت‌های هفته، تفکیک‌شده بر اساس پرسنل',
    description:
      'کل هفته را یک‌جا می‌بینید و با یک کلیک فقط نوبت‌های یک پرسنل را جدا می‌کنید. نوبت‌های لغوشده و عدم‌حضور هم می‌مانند تا در گزارش‌ها گم نشوند.',
  },
  {
    id: 'revenue',
    label: 'گزارش درآمد',
    caption: 'از درآمد کل تا درآمد خالص سالن',
    description:
      'درآمد کل، سهم پرسنل، هزینه‌ها و درآمد خالص روی یک صفحه. تفکیک نقدی، کارت‌خوان و آنلاین هم هست تا مغایرت مالی سریع پیدا شود.',
  },
  {
    id: 'payouts',
    label: 'صورت‌حساب پرسنل',
    caption: 'کمیسیون هر نفر، بدون ماشین‌حساب',
    description:
      'برای هر پرسنل درآمد ایجادشده، درصد کمیسیون، سهم خودش و سهم سالن محاسبه می‌شود؛ آخر ماه فقط پرداخت می‌کنید.',
  },
] as const;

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
    <section id="workspace" className="section-y">
      <div className="shell">
        <SectionHeading
          eyebrow="پنل مدیریت"
          title="پنلی که آخر شب، دو دقیقه‌ای جواب می‌دهد"
          description="لازم نیست حسابدار یا اپراتور باشید. تقویم، درآمد و صورت‌حساب پرسنل هر سه در یک زبان ساده نوشته شده‌اند."
        />

        <div className="mt-10 flex flex-col gap-5" data-reveal>
          <div
            role="tablist"
            aria-label="نمای پنل مدیریت"
            onKeyDown={onKeyDown}
            className="flex flex-wrap gap-2 rounded-xl border border-border bg-surface p-1.5 sm:inline-flex sm:self-center"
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
                  className={cn(
                    'min-h-11 flex-1 rounded-lg px-4 text-[0.875rem] font-semibold transition-colors duration-200 sm:flex-none',
                    selected
                      ? 'bg-primary-action text-text-inverse shadow-[var(--shadow-brand)]'
                      : 'text-text hover:bg-primary-subtle hover:text-primary-action',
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
