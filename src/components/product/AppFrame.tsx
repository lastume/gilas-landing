import type { ReactNode } from 'react';
import { SampleDataBadge } from '@/components/ui/Section';
import { cn } from '@/lib/cn';
import { SAMPLE_SALON } from '@/content/demo';

/**
 * Browser-chrome wrapper shared by every product preview, so the mockups read
 * as one coherent application instead of unrelated illustrations.
 *
 * The whole frame is `aria-hidden` where the caller asks for it: previews are
 * illustrations of the product, and screen-reader users get the surrounding
 * prose instead of a tour of fake table cells. Interactive demos (the booking
 * widget) are the exception and stay fully accessible.
 */
export function AppFrame({
  children,
  className,
  bodyClassName,
  label,
  url = SAMPLE_SALON.handle,
  showBadge = true,
  decorative = false,
}: {
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Short caption shown in the chrome, e.g. «تقویم هفتگی». */
  label?: string;
  url?: string;
  showBadge?: boolean;
  decorative?: boolean;
}) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-e3)]',
        className,
      )}
      {...(decorative ? { 'aria-hidden': true as const } : {})}
    >
      {/* Chrome bar. The tint runs from the brand rose across to teal at the
          inline-end, so the frame that wraps every mockup carries a little of
          the palette instead of being a grey strip. */}
      <div
        className="flex items-center gap-3 border-b border-border px-3 py-2.5 sm:px-4"
        /* `to left` starts at the inline-start (right) edge in this RTL
           document, so the sweep runs rose → neutral → teal in reading order. */
        style={{
          backgroundImage:
            'linear-gradient(to left, var(--color-accent-rose-soft) 0%, var(--color-surface-muted) 50%, var(--color-accent-teal-soft) 100%)',
        }}
      >
        {/* Window buttons in three palette hues rather than one pink and two
            greys — the smallest decorative element on the page and the one that
            most cheaply signals "this is a real application". */}
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-accent-rose-border" />
          <span className="size-2.5 rounded-full bg-accent-amber-border" />
          <span className="size-2.5 rounded-full bg-accent-green-border" />
        </span>

        {/* URLs are Latin and must render left-to-right even inside an RTL
            document, otherwise bidi reorders the path segments. */}
        <span
          dir="ltr"
          className="num min-w-0 flex-1 truncate rounded-md border border-border bg-surface px-2.5 py-1 text-start text-[0.6875rem] text-text-muted"
        >
          {url}
        </span>

        {label ? (
          <span className="hidden shrink-0 text-[0.6875rem] font-medium text-text-muted sm:block">
            {label}
          </span>
        ) : null}

        {showBadge ? (
          <span className="hidden shrink-0 md:block">
            <SampleDataBadge />
          </span>
        ) : null}
      </div>

      <div className={cn('bg-surface', bodyClassName)}>{children}</div>
    </div>
  );
}
