import { BRAND } from '@/content/site';
import { cn } from '@/lib/cn';

/**
 * Wordmark. The mark is an original cherry glyph ("گیلاس" = cherry) drawn from
 * the palette — a stem, a leaf and two fruit — which gives the brand a symbol
 * tied to its own name rather than a generic beauty-industry motif.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 34 34"
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      >
        <rect width="34" height="34" rx="10" fill="var(--color-primary-soft)" />
        <path
          d="M17.2 8.6c-1.9 2.6-3.4 5-4.3 7.1m4.3-7.1c1.9 2.5 3.6 4.8 4.7 6.8"
          stroke="var(--color-primary-hover)"
          strokeWidth="1.7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M17.4 9.2c2.3-1.1 4.5-1.3 6.4-.6-1.2 1.9-3.1 3-5.6 3.3"
          fill="var(--color-primary-border)"
        />
        <circle cx="12.3" cy="20.1" r="4.3" fill="var(--color-primary)" />
        <circle cx="21.8" cy="19.3" r="4.9" fill="var(--color-primary-action)" />
        <circle cx="20.2" cy="17.6" r="1.15" fill="#fff" opacity="0.55" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-heading">{BRAND.name}</span>
        <span className="mt-0.5 text-[0.6875rem] font-medium text-text-muted">{BRAND.tagline}</span>
      </span>
    </span>
  );
}
