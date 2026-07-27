import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { EXPENSES_TOTAL, PAYMENT_SPLIT, REVENUE_TREND, STAFF_PAYOUTS, staffById } from '@/content/demo';
import { ACCENTS, accentVars, type AccentName } from '@/lib/accents';
import { faNumber, faPercent, faToman, toFa } from '@/lib/fa';

/**
 * Revenue report (Features 9.2, 9.3, 10.2).
 *
 * Shows the arithmetic the backlog calls for rather than a single vanity total:
 * gross revenue → staff share → expenses → net. Each figure is derived from the
 * sample data in `demo.ts`, so the numbers actually add up.
 */

const GROSS = PAYMENT_SPLIT.reduce((sum, p) => sum + p.amount, 0);
const STAFF_SHARE = STAFF_PAYOUTS.reduce((sum, row) => {
  const commission = staffById(row.staffId)?.commission ?? 0;
  return sum + Math.round((row.revenue * commission) / 100);
}, 0);
const NET = GROSS - STAFF_SHARE - EXPENSES_TOTAL;
const MAX_TREND = Math.max(...REVENUE_TREND.map((d) => d.amount));

/* Payment-method bars carry a distinct accent hue each (see PAYMENT_SPLIT), and
   every row still prints its amount and percentage, so the breakdown never
   relies on hue discrimination alone. */

export function RevenueReport() {
  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.8125rem] font-bold text-heading">گزارش مالی — مرداد ۱۴۰۴</p>
        <span className="num inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-muted px-2 py-1 text-[0.6875rem] text-text-muted">
          <Icon name="clock" size={12} />
          بازه: ۱ تا ۳۱ مرداد
        </span>
      </div>

      {/* Net-income waterfall.

          Three colours for four tiles, because there are only three *roles*
          here: what came in (teal), what goes back out (amber, shared by both
          deductions so they read as the same kind of line), and what is left
          (rose, the brand hue, on the one figure the page wants read first).
          Giving each tile its own hue would imply four unrelated categories. */}
      <ul className="grid gap-2 sm:grid-cols-4">
        <Metric label="درآمد کل" value={faToman(GROSS)} tone="in" />
        <Metric label="سهم پرسنل" value={`− ${faToman(STAFF_SHARE)}`} tone="out" />
        <Metric label="هزینه‌های سالن" value={`− ${faToman(EXPENSES_TOTAL)}`} tone="out" />
        <Metric label="درآمد خالص سالن" value={faToman(NET)} tone="net" />
      </ul>

      <div className="grid gap-3 lg:grid-cols-2">
        {/* Payment-method split */}
        <div className="rounded-lg border border-border p-3">
          <p className="text-[0.75rem] font-bold text-heading">تفکیک بر اساس روش پرداخت</p>
          <ul className="mt-3 flex flex-col gap-2.5">
            {PAYMENT_SPLIT.map((row) => {
              const share = Math.round((row.amount / GROSS) * 100);
              return (
                <li key={row.id}>
                  <div className="flex items-baseline justify-between gap-2 text-[0.6875rem]">
                    <span className="flex items-center gap-1.5 font-medium text-text">
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: row.color }}
                      />
                      {row.label}
                    </span>
                    <span className="num text-text-muted">
                      {faToman(row.amount)} · {faPercent(share)}
                    </span>
                  </div>
                  {/* Track tinted with the row's own hue at 8% instead of flat
                      grey, so an empty track still belongs to its bar. The fill
                      carries a slight ramp toward the end for depth. */}
                  <div
                    aria-hidden="true"
                    className="mt-1 h-2 overflow-hidden rounded-full"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${row.color} 9%, var(--color-surface-muted))`,
                    }}
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{
                        width: `${share}%`,
                        backgroundImage: `linear-gradient(to left, ${row.color}, color-mix(in srgb, ${row.color} 78%, white))`,
                      }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 border-t border-border pt-2 text-[0.625rem] leading-relaxed text-text-muted">
            همین تفکیک، به‌همراه گزارش هزینه‌ها و کمیسیون پرسنل، به‌شکل ساختاریافته و قابل
            خروجی‌گرفتن برای حسابداری و امور مالیاتی در دسترس است.
          </p>
        </div>

        {/* Daily trend. Same reasoning as the hero's version: one measure over
            time stays on one hue and varies by lightness, with the peak day
            filled solid. Values are printed above every bar, so the ramp is
            decoration rather than the encoding. */}
        <div className="rounded-lg border border-border p-3">
          <p className="text-[0.75rem] font-bold text-heading">روند درآمد روزانه</p>
          <div className="mt-3 flex h-28 items-end justify-between gap-2 border-b border-primary-border/50 pb-px">
            {REVENUE_TREND.map((day) => {
              const isPeak = day.amount === MAX_TREND;
              return (
                <span key={day.day} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                  <span
                    className={cn(
                      'num text-center text-[0.5625rem] font-semibold',
                      isPeak ? 'text-primary-action' : 'text-text-muted',
                    )}
                  >
                    {faNumber(Math.round(day.amount / 100_000) / 10)}
                  </span>
                  <span
                    className="block w-full rounded-t-[4px]"
                    style={{
                      height: `${Math.round((day.amount / MAX_TREND) * 100)}%`,
                      backgroundImage: isPeak
                        ? 'linear-gradient(to top, var(--color-primary-active), var(--color-primary-action) 65%, var(--color-primary))'
                        : 'linear-gradient(to top, color-mix(in srgb, var(--color-primary) 48%, transparent), color-mix(in srgb, var(--color-primary) 22%, transparent))',
                    }}
                  />
                  <span className="block truncate text-center text-[0.5625rem] text-text-muted">
                    {day.day}
                  </span>
                </span>
              );
            })}
          </div>
          <p className="mt-2 text-[0.625rem] text-text-muted">ارقام به میلیون تومان</p>
        </div>
      </div>
    </div>
  );
}

const METRIC_TONES = {
  in: { accent: 'teal', value: 'text-heading' },
  out: { accent: 'amber', value: 'text-text' },
  net: { accent: 'rose', value: 'text-[var(--accent-fg)]' },
} as const satisfies Record<string, { accent: AccentName; value: string }>;

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: keyof typeof METRIC_TONES;
}) {
  const { accent, value: valueClass } = METRIC_TONES[tone];
  return (
    <li
      style={accentVars(accent)}
      className={cn(
        'relative overflow-hidden rounded-lg border p-3 ps-3.5',
        'border-[color-mix(in_srgb,var(--accent-border)_65%,var(--color-border))]',
        tone === 'net' ? 'tile-accent' : 'bg-surface-muted/50',
      )}
    >
      {/* Spine on the inline-start edge in the tile's hue — a 3px marker reads
          as clearly as a fill without putting a colour behind the number. */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 start-0 w-[3px] bg-[var(--accent-fg)]"
      />
      <p className="text-[0.6875rem] text-text-muted">{label}</p>
      <p className={cn('num mt-1 text-[0.8125rem] font-bold', valueClass)}>{value}</p>
    </li>
  );
}

/** Staff statement (Feature 8.6) — used by the third workspace tab. */
export function StaffPayouts() {
  return (
    <div className="flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[0.8125rem] font-bold text-heading">صورت‌حساب پرسنل — مرداد ۱۴۰۴</p>
        <span className="num text-[0.6875rem] text-text-muted">
          جمع کمیسیون قابل پرداخت: {faToman(STAFF_SHARE)}
        </span>
      </div>

      <div
        role="region"
        aria-label="جدول صورت‌حساب پرسنل — برای دیدن همه ستون‌ها بپیمایید"
        tabIndex={0}
        className="overflow-x-auto"
      >
        <table className="w-full min-w-[34rem] border-collapse text-start">
          <caption className="sr-only">
            درآمد ایجادشده، درصد کمیسیون، سهم پرسنل و سهم سالن برای هر پرسنل
          </caption>
          <thead>
            <tr className="border-b border-border text-[0.6875rem] text-text-muted">
              <th scope="col" className="px-2 py-2 text-start font-medium">پرسنل</th>
              <th scope="col" className="px-2 py-2 text-start font-medium">خدمات</th>
              <th scope="col" className="px-2 py-2 text-start font-medium">درآمد ایجادشده</th>
              <th scope="col" className="px-2 py-2 text-start font-medium">کمیسیون</th>
              <th scope="col" className="px-2 py-2 text-start font-medium">سهم پرسنل</th>
              <th scope="col" className="px-2 py-2 text-start font-medium">سهم سالن</th>
            </tr>
          </thead>
          <tbody>
            {STAFF_PAYOUTS.map((row) => {
              const staff = staffById(row.staffId);
              const staffColor = ACCENTS[staff?.accent ?? 'rose'].fg;
              const commission = staff?.commission ?? 0;
              const staffShare = Math.round((row.revenue * commission) / 100);
              return (
                <tr
                  key={row.staffId}
                  className="border-b border-border last:border-0"
                  /* A 4% wash of the row's stylist colour: enough to band the
                     table by person, far too little to affect the ink on it
                     (heading stays ≥16:1). */
                  style={{
                    backgroundColor: `color-mix(in srgb, ${staffColor} 4%, transparent)`,
                  }}
                >
                  <th scope="row" className="px-2 py-2.5 text-start">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: staffColor }}
                      />
                      <span className="text-[0.75rem] font-semibold text-heading">
                        {staff?.name}
                      </span>
                    </span>
                  </th>
                  <td className="num px-2 py-2.5 text-[0.75rem] text-text">{toFa(row.services)}</td>
                  <td className="num px-2 py-2.5 text-[0.75rem] text-text">
                    {faToman(row.revenue)}
                  </td>
                  <td className="num px-2 py-2.5 text-[0.75rem] text-text-muted">
                    {faPercent(commission)}
                  </td>
                  {/* The payable figure — the one number in this table anyone
                      acts on — is printed in that stylist's own colour, so it
                      links back to the dot at the start of the row. All three
                      clear 4.5:1 on the row's 4% tint. */}
                  <td
                    className="num px-2 py-2.5 text-[0.75rem] font-bold"
                    style={{ color: staffColor }}
                  >
                    {faToman(staffShare)}
                  </td>
                  <td className="num px-2 py-2.5 text-[0.75rem] text-text">
                    {faToman(row.revenue - staffShare)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-[0.75rem] leading-relaxed text-text-muted">
        فقط نوبت‌های «انجام‌شده» در این محاسبه می‌آیند. اگر برای مشتری‌هایی که خودِ پرسنل آورده
        درصد دیگری تعریف کرده باشید، همان درصد اعمال می‌شود.
      </p>
    </div>
  );
}
