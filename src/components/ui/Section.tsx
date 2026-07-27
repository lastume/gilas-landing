import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { ACCENTS, type AccentName } from '@/lib/accents';
import { Icon, type IconName } from './Icon';

/** Small pill above a section heading. Purely typographic — no icon required. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-primary-border/70',
        'bg-primary-subtle px-3.5 py-1.5 text-[0.8125rem] font-medium text-primary-action',
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Badge that marks every product mockup as containing invented data. */
export function SampleDataBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted',
        'px-2.5 py-1 text-[0.6875rem] font-medium text-text-muted',
        className,
      )}
    >
      <Icon name="sparkle" size={12} />
      داده‌های نمونه
    </span>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  /** Rendered as the section's h2. */
  title: ReactNode;
  description?: ReactNode;
  /** Centred by default; `start` aligns to the reading edge (right in RTL). */
  align?: 'center' | 'start';
  className?: string;
  children?: ReactNode;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  children,
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <div
      data-reveal
      className={cn(
        'flex flex-col gap-4',
        centered ? 'items-center text-center' : 'items-start text-start',
        centered && 'mx-auto max-w-3xl',
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-h2">{title}</h2>
      {description ? (
        <p className={cn('text-lead text-text-muted', centered && 'max-w-2xl')}>{description}</p>
      ) : null}
      {children}
    </div>
  );
}

/**
 * Icon in a soft rounded tile — the recurring visual motif for features.
 *
 * Defaults to the brand rose; passing an `accent` swaps in one of the
 * supporting hues so a grid of tiles reads as a set rather than a repetition.
 * All accents clear 4.5:1 against their own soft tint.
 */
export function IconTile({
  name,
  accent = 'rose',
  className,
  size = 22,
}: {
  name: IconName;
  accent?: AccentName;
  className?: string;
  size?: number;
}) {
  const { fg, soft, border } = ACCENTS[accent];
  return (
    <span
      className={cn('inline-grid size-11 shrink-0 place-items-center rounded-lg border', className)}
      style={{ color: fg, backgroundColor: soft, borderColor: border }}
    >
      <Icon name={name} size={size} />
    </span>
  );
}
