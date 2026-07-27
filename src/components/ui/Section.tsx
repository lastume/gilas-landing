import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { accentVars, type AccentName } from '@/lib/accents';
import { Icon, type IconName } from './Icon';

/**
 * Small pill above a section heading.
 *
 * Defaults to the brand rose. Passing an `accent` gives a section its own hue,
 * which is how the page gets colour variety between sections without any of
 * them needing a coloured background: the eyebrow is the only saturated element
 * in the heading block, so it tints the section by implication.
 *
 * Every accent clears 4.5:1 on its own soft tint, so the label stays readable
 * whichever hue it lands on.
 */
export function Eyebrow({
  children,
  accent = 'rose',
  className,
}: {
  children: ReactNode;
  accent?: AccentName;
  className?: string;
}) {
  return (
    <span
      style={accentVars(accent)}
      className={cn(
        'tile-accent inline-flex items-center gap-2 rounded-full border',
        'border-[var(--accent-border)] px-3.5 py-1.5 text-[0.8125rem] font-medium',
        'text-[var(--accent-fg)]',
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Badge that marks every product mockup as containing invented data.
 *
 * Amber rather than neutral grey: this is a caveat, and the palette already
 * carries amber as its "needs attention, not an error" hue (it is the
 * `pending` status colour). It reads as a notice at a glance instead of
 * disappearing into the frame's chrome, and #8f5d0d on its own tint is 5.0:1.
 */
export function SampleDataBadge({ className }: { className?: string }) {
  return (
    <span
      style={accentVars('amber')}
      className={cn(
        'tile-accent inline-flex items-center gap-1.5 rounded-full border',
        'border-[var(--accent-border)] px-2.5 py-1 text-[0.6875rem] font-medium',
        'text-[var(--accent-fg)]',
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
  /** Hue for the eyebrow and the rule under the heading. Defaults to rose. */
  accent?: AccentName;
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
  accent = 'rose',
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
      style={accentVars(accent)}
      className={cn(
        'flex flex-col gap-4',
        centered ? 'items-center text-center' : 'items-start text-start',
        centered && 'mx-auto max-w-3xl',
        className,
      )}
    >
      {eyebrow ? <Eyebrow accent={accent}>{eyebrow}</Eyebrow> : null}
      <h2 className="text-h2">{title}</h2>
      {/* A short accent rule between the title and the description. Decorative,
          but it carries the section's hue down past the eyebrow so the colour
          belongs to the whole heading block rather than to one pill. */}
      <span
        aria-hidden="true"
        className={cn('rule-accent -mt-1 block h-px', centered ? 'w-28' : 'w-20')}
      />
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
 * All accents clear 4.5:1 against their own soft tint, and `.tile-accent` never
 * goes darker than that tint, so the glyph stays at the same ratio the flat
 * fill shipped with.
 */
export function IconTile({
  name,
  accent = 'rose',
  className,
  size = 22,
  /** Box size utility. Separate from `className` because `cn()` is a plain
      joiner — two conflicting `size-*` classes would be resolved by stylesheet
      order rather than by call site. */
  box = 'size-11',
}: {
  name: IconName;
  accent?: AccentName;
  className?: string;
  size?: number;
  box?: string;
}) {
  return (
    <span
      style={accentVars(accent)}
      className={cn(
        'tile-accent shadow-accent relative inline-grid shrink-0 place-items-center',
        box,
        'rounded-lg border border-[var(--accent-border)] text-[var(--accent-fg)]',
        className,
      )}
    >
      {/* Inner highlight along the top edge: the detail that makes the tile read
          as a material with a light on it rather than a flat swatch. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(to_bottom,rgba(255,255,255,0.65),transparent_45%)]"
      />
      <Icon name={name} size={size} className="relative" />
    </span>
  );
}
