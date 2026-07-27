import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { EXPENSES_TOTAL, PAYMENT_SPLIT, REVENUE_TREND, STAFF_PAYOUTS, staffById } from '@/content/demo';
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

      {/* Net-income waterfall */}
      <ul className="grid gap-2 sm:grid-cols-4">
        <Metric label="درآمد کل" value={faToman(GROSS)} tone="neutral" />
        <Metric label="سهم پرسنل" value={`− ${faToman(STAFF_SHARE)}`} tone="minus" />
        <Metric label="هزینه‌های سالن" value={`− ${faToman(EXPENSES_TOTAL)}`} tone="minus" />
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
                  <div
                    aria-hidden="true"
                    className="mt-1 h-2 overflow-hidden rounded-full bg-surface-muted"
                  >
                    <span
                      className="block h-full rounded-full"
                      style={{ width: `${share}%`, backgroundColor: row.color }}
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

        {/* Daily trend */}
        <div className="rounded-lg border border-border p-3">
          <p className="text-[0.75rem] font-bold text-heading">روند درآمد روزانه</p>
          <div className="mt-3 flex h-28 items-end justify-between gap-2">
            {REVENUE_TREND.map((day) => {
              const isPeak = day.amount === MAX_TREND;
              return (
                <span key={day.day} className="flex h-full flex-1 flex-col justify-end gap-1.5">
                  <span className="num text-center text-[0.5625rem] font-semibold text-text-muted">
                    {faNumber(Math.round(day.amount / 100_000) / 10)}
                  </span>
                  <span
                    className={cn(
                      'block w-full rounded-t-[4px]',
                      isPeak ? 'bg-primary-action' : 'bg-primary/30',
                    )}
                    style={{ height: `${Math.round((day.amount / MAX_TREND) * 100)}%` }}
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

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: 'neutral' | 'minus' | 'net';
}) {
  return (
    <li
      className={cn(
        'rounded-lg border p-3',
        tone === 'net'
          ? 'border-primary-border bg-primary-subtle'
          : 'border-border bg-surface-muted/50',
      )}
    >
      <p className="text-[0.6875rem] text-text-muted">{label}</p>
      <p
        className={cn(
          'num mt-1 text-[0.8125rem] font-bold',
          tone === 'net' ? 'text-primary-action' : tone === 'minus' ? 'text-text' : 'text-heading',
        )}
      >
        {value}
      </p>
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
              const commission = staff?.commission ?? 0;
              const staffShare = Math.round((row.revenue * commission) / 100);
              return (
                <tr key={row.staffId} className="border-b border-border last:border-0">
                  <th scope="row" className="px-2 py-2.5 text-start">
                    <span className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: staff?.accent }}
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
                  <td className="num px-2 py-2.5 text-[0.75rem] font-bold text-primary-action">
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
