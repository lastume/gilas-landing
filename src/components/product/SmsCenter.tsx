import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { SMS_SAMPLES } from '@/content/demo';
import { accentVars } from '@/lib/accents';
import { toFa } from '@/lib/fa';

/**
 * The central SMS module (backlog §9.4) as it appears in the panel: a list of
 * message types with a toggle each, plus the reminder timing. Used as the final
 * section's product preview.
 *
 * Toggles are rendered in their "on" state as static illustrations — the parent
 * marks this decorative, and the surrounding copy explains that each message can
 * be switched off, so nothing here is a control that fails to work.
 */

const REMINDER_HOURS = 24;

export function SmsCenter({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col gap-3 p-4 sm:p-5', className)}>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[0.8125rem] font-bold text-heading">پیامک‌های سالن</p>
        {/* The reminder window is an "upcoming" fact, so it takes the amber the
            page uses for that everywhere else (5.0:1 on its own tint). */}
        <span className="num inline-flex items-center gap-1.5 rounded-md border border-accent-amber-border bg-accent-amber-soft px-2 py-1 text-[0.6875rem] text-accent-amber">
          <Icon name="clock" size={12} />
          یادآوری: {toFa(REMINDER_HOURS)} ساعت قبل
        </span>
      </div>

      <ul className="flex flex-col gap-2">
        {SMS_SAMPLES.map((sms) => (
          <li
            key={sms.id}
            style={accentVars(sms.accent)}
            className="rounded-lg border border-[color-mix(in_srgb,var(--accent-border)_60%,var(--color-border))] p-3"
          >
            <div className="flex items-center gap-2">
              <span className="tile-accent grid size-7 shrink-0 place-items-center rounded-md border border-[var(--accent-border)] text-[var(--accent-fg)]">
                <Icon name="message" size={14} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.75rem] font-bold text-heading">
                  {sms.kind}
                </span>
                <span className="block text-[0.625rem] text-text-muted">گیرنده: {sms.to}</span>
              </span>
              {/* Illustrative switch in its enabled state. `justify-end` puts
                  the knob at the inline-end edge (left in RTL), which is what
                  "on" looks like in a right-to-left interface. */}
              <span
                aria-hidden="true"
                className="flex h-5 w-9 shrink-0 items-center justify-end rounded-full bg-status-done p-0.5"
              >
                <span className="block size-4 rounded-full bg-white shadow-sm" />
              </span>
            </div>
            {/* The message body sits on a 6% wash of its own accent with a
                matching spine, so the three templates are visually separable
                while the text stays on a near-white ground (≥7.5:1). */}
            <p
              dir="rtl"
              className="mt-2.5 rounded-lg border-s-2 border-[var(--accent-fg)] bg-[color-mix(in_srgb,var(--accent-fg)_6%,var(--color-surface-muted))] p-2.5 text-[0.6875rem] leading-relaxed text-text"
            >
              {sms.body}
            </p>
          </li>
        ))}
      </ul>

      <p className="flex items-start gap-1.5 text-[0.625rem] leading-relaxed text-text-muted">
        <Icon name="shield" size={12} className="mt-0.5 shrink-0 text-status-done" />
        وضعیت ارسال هر پیامک ثبت می‌شود و برای نوبت‌های لغوشده یادآوری فرستاده نمی‌شود.
      </p>
    </div>
  );
}
