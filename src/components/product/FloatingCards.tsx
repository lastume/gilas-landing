import { Icon } from '@/components/ui/Icon';
import { accentVars, type AccentName } from '@/lib/accents';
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
  accent = 'rose',
  children,
}: FloatProps & { accent?: AccentName; children: React.ReactNode }) {
  return (
    <div
      style={{
        ...accentVars(accent),
        animationDelay: `${delay}ms`,
        // Depth-scaled translation on top of the idle float keyframes.
        translate: `calc(var(--px, 0) * ${depth * 14}px) calc(var(--py, 0) * ${depth * 10}px)`,
        transform: `translateZ(${depth * 44}px)`,
      }}
      className={cn(
        'absolute w-max max-w-[13.5rem] overflow-hidden rounded-xl border bg-surface/95',
        'border-[color-mix(in_srgb,var(--accent-border)_65%,var(--color-border))]',
        'p-3 shadow-[var(--shadow-e4)] backdrop-blur-sm animate-float',
        className,
      )}
    >
      {/* Accent edge along the top and a wash from the inline-start corner:
          each of the three cards is a different product moment, so each gets a
          different hue rather than three identical white rectangles. */}
      <span aria-hidden="true" className="rule-accent absolute inset-x-0 top-0 h-px" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(200deg, color-mix(in srgb, var(--accent-fg) 7%, transparent) 0%, transparent 60%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** A booking that just came in through the salon's public page. */
export function NewBookingCard(props: FloatProps) {
  return (
    <Shell accent="rose" {...props}>
      <div className="flex items-start gap-2.5">
        <span className="tile-accent relative grid size-8 shrink-0 place-items-center rounded-lg border border-[var(--accent-border)] text-[var(--accent-fg)]">
          <Icon name="calendar" size={16} />
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-lg border border-[var(--accent-fg)]"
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

/** The automatic confirmation SMS. Green: something completed successfully. */
export function SmsCard(props: FloatProps) {
  return (
    <Shell accent="green" {...props}>
      <div className="flex items-center gap-2">
        <span className="tile-accent grid size-6 shrink-0 place-items-center rounded-md border border-[var(--accent-border)] text-[var(--accent-fg)]">
          <Icon name="message" size={13} />
        </span>
        <p className="text-[0.6875rem] font-semibold text-heading">پیامک تأیید ارسال شد</p>
      </div>
      <p className="mt-2 rounded-lg border-s-2 border-[var(--accent-fg)] bg-[color-mix(in_srgb,var(--accent-fg)_6%,var(--color-surface-muted))] p-2 text-[0.625rem] leading-relaxed text-text">
        سالن زیبایی نیلا | نوبت شما برای «کراتین مو» روز یک‌شنبه ۱۳ مرداد ساعت ۱۳:۰۰ ثبت شد.
      </p>
    </Shell>
  );
}

/**
 * Commission split the moment the appointment is marked as done. Teal: the
 * money-movement card, and the counterweight to the rose booking card on the
 * opposite side of the hero mockup.
 *
 * The two segments of the split bar are the stylist's share and the salon's, so
 * they are two categories and get two hues — teal and plum — separated by a 2px
 * gap in the surface colour rather than butting up against each other. Both
 * percentages are printed underneath.
 */
export function CommissionCard(props: FloatProps) {
  return (
    <Shell accent="teal" {...props}>
      <p className="text-[0.6875rem] font-semibold text-heading">تقسیم سهم خدمت</p>
      <p className="num mt-1 text-xs font-bold text-heading">{faToman(3_800_000)}</p>
      <div aria-hidden="true" className="mt-2 flex h-1.5 gap-[2px] overflow-hidden rounded-full">
        <span className="block rounded-full bg-accent-teal" style={{ width: '45%' }} />
        <span className="block flex-1 rounded-full bg-accent-plum/45" />
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[0.625rem] text-text-muted">
        <span className="num flex items-center gap-1">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-teal" />
          سهم پرسنل ٪۴۵
        </span>
        <span className="num flex items-center gap-1">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent-plum/45" />
          سهم سالن ٪۵۵
        </span>
      </div>
    </Shell>
  );
}
