import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import {
  REVENUE_TREND,
  SAMPLE_SALON,
  TODAY_SUMMARY,
  WEEK_APPOINTMENTS,
  serviceById,
  staffById,
} from '@/content/demo';
import { ACCENTS, accentVars } from '@/lib/accents';
import { faNumber, faTomanShort, toFa } from '@/lib/fa';
import { StatusChip } from './StatusChip';

/**
 * "Today at the salon" — the dashboard summary from Feature 10.1.
 *
 * Purely presentational and marked decorative by its parent: the value it adds
 * is showing a salon owner what the panel looks like, and the prose beside it
 * carries the same information for assistive technology.
 */

/* One accent per tile, assigned by what the number *is*: green for money in,
   plum for the calendar (the same hue the calendar panel uses everywhere else),
   teal for new customers, amber for money still owed. Four figures that used to
   share one pink icon now read as four different kinds of thing at a glance.
   The label above each value says which is which, so nothing rests on hue. */
const TILES = [
  {
    label: 'درآمد امروز',
    value: faTomanShort(TODAY_SUMMARY.revenue),
    icon: 'money' as const,
    accent: 'green' as const,
  },
  {
    label: 'نوبت امروز',
    value: `${toFa(TODAY_SUMMARY.appointments)} نوبت`,
    icon: 'calendar' as const,
    accent: 'plum' as const,
  },
  {
    label: 'مشتری جدید',
    value: `${toFa(TODAY_SUMMARY.newCustomers)} نفر`,
    icon: 'user-check' as const,
    accent: 'teal' as const,
  },
  {
    label: 'مانده بدهی',
    value: faTomanShort(TODAY_SUMMARY.unpaid),
    icon: 'receipt' as const,
    accent: 'amber' as const,
  },
];

/* Tuesday's rows, i.e. the day the tiles above describe. */
const TODAY_ROWS = WEEK_APPOINTMENTS.filter((a) => a.day === 3).slice(0, 3);

const MAX_TREND = Math.max(...REVENUE_TREND.map((d) => d.amount));

export function TodayDashboard({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-4 p-4 sm:p-5', className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[0.8125rem] font-bold text-heading">{SAMPLE_SALON.name}</p>
          <p className="num text-[0.6875rem] text-text-muted">
            سه‌شنبه ۱۵ مرداد — ساعت کاری {SAMPLE_SALON.hours}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-status-done-soft px-2 py-0.5 text-[0.6875rem] font-medium text-status-done">
          <span className="size-1.5 rounded-full bg-current" />
          سالن باز است
        </span>
      </div>

      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {TILES.map((tile) => (
          <li
            key={tile.label}
            style={accentVars(tile.accent)}
            className="relative overflow-hidden rounded-lg border border-[color-mix(in_srgb,var(--accent-border)_60%,var(--color-border))] p-2.5"
            /* A 5% wash of the tile's accent instead of flat muted grey. The
               value on top is `text-heading`, ≥16:1 on all four. */
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'linear-gradient(155deg, color-mix(in srgb, var(--accent-fg) 8%, var(--color-surface)) 0%, color-mix(in srgb, var(--accent-fg) 3%, var(--color-surface)) 100%)',
              }}
            />
            <span className="relative flex items-center gap-1.5 text-[0.6875rem] text-text-muted">
              <Icon name={tile.icon} size={13} className="text-[var(--accent-fg)]" />
              {tile.label}
            </span>
            <p className="num relative mt-1 text-[0.8125rem] font-bold text-heading">{tile.value}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        {/* Today's appointment list */}
        <div className="rounded-lg border border-border">
          <p className="border-b border-border px-3 py-2 text-[0.75rem] font-bold text-heading">
            نوبت‌های امروز
          </p>
          <ul>
            {TODAY_ROWS.map((row) => {
              const service = serviceById(row.serviceId);
              const staff = staffById(row.staffId);
              const staffColor = ACCENTS[staff?.accent ?? 'rose'].fg;
              return (
                <li
                  key={row.id}
                  className="flex items-center gap-2.5 border-b border-border px-3 py-2 last:border-0"
                >
                  {/* The time takes the stylist's hue, matching the bar beside
                      it, so a row is one colour rather than pink-then-something
                      -else. All three staff colours clear 4.5:1 on white. */}
                  <span
                    className="num w-10 shrink-0 text-[0.75rem] font-bold"
                    style={{ color: staffColor }}
                  >
                    {toFa(row.start)}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-7 w-0.5 shrink-0 rounded-full"
                    style={{ backgroundColor: staffColor }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.75rem] font-semibold text-heading">
                      {row.customer}
                    </span>
                    <span className="block truncate text-[0.6875rem] text-text-muted">
                      {service?.name} · {staff?.name}
                    </span>
                  </span>
                  <span className="hidden shrink-0 sm:block">
                    <StatusChip status={row.status} />
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Six-day revenue trend.

            One measure over time is a *sequential* series, so it stays in a
            single hue and gets its variation from lightness — a bar per day in
            a different colour would imply the days differ in kind. Each bar is
            a vertical rose ramp (deep at the baseline, light at the cap) with
            the peak day filled solid, which is the only bar that needs to stand
            out and is labelled by its weekday letter underneath. */}
        <div className="rounded-lg border border-border p-3">
          <p className="text-[0.75rem] font-bold text-heading">درآمد این هفته</p>
          <p className="num mt-0.5 text-[0.6875rem] text-text-muted">
            جمع {faNumber(REVENUE_TREND.reduce((sum, d) => sum + d.amount, 0) / 1_000_000)} میلیون
            تومان
          </p>
          <div className="mt-3 flex h-20 items-end justify-between gap-1.5 border-b border-primary-border/50 pb-px">
            {REVENUE_TREND.map((day) => {
              const isPeak = day.amount === MAX_TREND;
              return (
                <span key={day.day} className="flex h-full flex-1 flex-col justify-end gap-1">
                  <span
                    className="block w-full rounded-t-[3px]"
                    style={{
                      height: `${Math.round((day.amount / MAX_TREND) * 100)}%`,
                      backgroundImage: isPeak
                        ? 'linear-gradient(to top, var(--color-primary-active), var(--color-primary-action) 65%, var(--color-primary))'
                        : 'linear-gradient(to top, color-mix(in srgb, var(--color-primary) 52%, transparent), color-mix(in srgb, var(--color-primary) 26%, transparent))',
                    }}
                  />
                  <span
                    className={cn(
                      'block text-center text-[0.625rem]',
                      isPeak ? 'font-bold text-primary-action' : 'text-text-muted',
                    )}
                  >
                    {day.initial}
                  </span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
