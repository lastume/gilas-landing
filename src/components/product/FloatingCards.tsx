import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { faToman, toFa } from '@/lib/fa';

/**
 * The small cards that float around the hero mockup.
 *
 * Each one is a real product moment (a new booking arriving, the confirmation
 * SMS going out, the commission being split), not abstract decoration. They sit
 * on a `preserve-3d` stage and take their parallax from the `--px`/`--py`
 * pointer variables written by `usePointerTilt`, scaled per card by `--depth`.
 */

type FloatProps = { className?: string; depth?: number; delay?: number };

function Shell({
  className,
  depth = 1,
  delay = 0,
  children,
}: FloatProps & { children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'absolute w-max max-w-[13.5rem] rounded-xl border border-border bg-surface/95',
        'p-3 shadow-[var(--shadow-e4)] backdrop-blur-sm animate-float',
        className,
      )}
      style={{
        animationDelay: `${delay}ms`,
        // Depth-scaled translation on top of the idle float keyframes.
        translate: `calc(var(--px, 0) * ${depth * 14}px) calc(var(--py, 0) * ${depth * 10}px)`,
        transform: `translateZ(${depth * 44}px)`,
      }}
    >
      {children}
    </div>
  );
}

/** A booking that just came in through the salon's public page. */
export function NewBookingCard(props: FloatProps) {
  return (
    <Shell {...props}>
      <div className="flex items-start gap-2.5">
        <span className="relative grid size-8 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary-action">
          <Icon name="calendar" size={16} />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-lg border border-primary"
            style={{ animation: 'gilas-pulse-ring 2.6s var(--ease-out-soft) infinite' }}
          />
        </span>
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-semibold text-primary-action">نوبت آنلاین جدید</p>
          <p className="mt-0.5 text-xs font-bold text-heading">مینا شریفی</p>
          <p className="num mt-0.5 text-[0.6875rem] text-text-muted">
            کراتین مو · یک‌شنبه ۱۳ مرداد · {toFa('13:00')}
          </p>
        </div>
      </div>
    </Shell>
  );
}

/** The automatic confirmation SMS. */
export function SmsCard(props: FloatProps) {
  return (
    <Shell {...props}>
      <div className="flex items-center gap-2">
        <Icon name="message" size={14} className="shrink-0 text-status-done" />
        <p className="text-[0.6875rem] font-semibold text-heading">پیامک تأیید ارسال شد</p>
      </div>
      <p className="mt-2 rounded-lg bg-surface-muted p-2 text-[0.625rem] leading-relaxed text-text">
        سالن زیبایی نیلا | نوبت شما برای «کراتین مو» روز یک‌شنبه ۱۳ مرداد ساعت ۱۳:۰۰ ثبت شد.
      </p>
    </Shell>
  );
}

/** Commission split the moment the appointment is marked as done. */
export function CommissionCard(props: FloatProps) {
  return (
    <Shell {...props}>
      <p className="text-[0.6875rem] font-semibold text-heading">تقسیم سهم خدمت</p>
      <p className="num mt-1 text-xs font-bold text-heading">{faToman(3_800_000)}</p>
      <div
        aria-hidden="true"
        className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-surface-muted"
      >
        <span className="block bg-primary-action" style={{ width: '45%' }} />
        <span className="block bg-primary/30" style={{ width: '55%' }} />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[0.625rem] text-text-muted">
        <span className="num">سهم پرسنل ٪۴۵</span>
        <span className="num">سهم سالن ٪۵۵</span>
      </div>
    </Shell>
  );
}
