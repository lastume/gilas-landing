import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const BASE =
  'relative inline-flex items-center justify-center gap-2 rounded-lg font-semibold ' +
  'transition-[background-color,border-color,color,box-shadow,transform] duration-200 ' +
  'ease-[var(--ease-out-soft)] select-none whitespace-nowrap ' +
  'active:translate-y-px disabled:pointer-events-none disabled:opacity-55 ' +
  'aria-disabled:pointer-events-none aria-disabled:opacity-55';

const VARIANTS: Record<Variant, string> = {
  /* White-on-#C82C59 is 5.3:1. The lighter --color-primary is only 4.4:1, so it
     is reserved for decorative fills and never used behind button text. */
  primary:
    'bg-primary-action text-text-inverse shadow-[var(--shadow-brand)] ' +
    'hover:bg-primary-hover active:bg-primary-active',
  secondary:
    'bg-surface text-heading border border-border-strong shadow-[var(--shadow-e1)] ' +
    'hover:border-primary-border hover:bg-primary-subtle',
  ghost: 'text-primary-action hover:bg-primary-soft',
};

/* Heights stay at or above the 44px minimum touch target on every size. */
const SIZES: Record<Size, string> = {
  md: 'min-h-11 px-5 text-[0.9375rem]',
  lg: 'min-h-13 px-6 text-base sm:px-7',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Renders a forward-pointing arrow after the label. */
  withArrow?: boolean;
};

type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    /** Swaps the label for a spinner and blocks interaction. */
    loading?: boolean;
    loadingLabel?: string;
    ref?: Ref<HTMLButtonElement>;
  };

type LinkProps = CommonProps & {
  href: string;
};

function classes(variant: Variant = 'primary', size: Size = 'md', className?: string) {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}

/**
 * The page is RTL, so "forward" is toward the left edge — which is exactly where
 * the `arrow` glyph points. It is marked decorative because the button label
 * already carries the meaning.
 */
function Arrow() {
  return <Icon name="arrow" size={18} className="shrink-0" />;
}

export function Button({
  variant,
  size,
  className,
  children,
  withArrow,
  loading = false,
  loadingLabel = 'در حال ارسال…',
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={classes(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <>
          <Icon name="spinner" size={18} className="animate-spin" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          <span>{children}</span>
          {withArrow ? <Arrow /> : null}
        </>
      )}
    </button>
  );
}

/** Anchor-styled-as-button, for navigation rather than actions. */
export function ButtonLink({ variant, size, className, children, withArrow, href }: LinkProps) {
  const isInternalAnchor = href.startsWith('#');
  const cls = classes(variant, size, className);

  if (isInternalAnchor) {
    return (
      <a href={href} className={cls}>
        <span>{children}</span>
        {withArrow ? <Arrow /> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      {withArrow ? <Arrow /> : null}
    </Link>
  );
}
