import type { SVGProps } from 'react';

/**
 * Hand-rolled icon set.
 *
 * A dedicated icon package (Phosphor/Lucide) would add a dependency and, more
 * importantly, ship icons we never use. The page needs ~20 glyphs, so they live
 * here as a single tree-shakeable map drawn on a 24px grid with a 1.6 stroke to
 * match Vazirmatn's weight.
 *
 * Every icon is decorative by default (`aria-hidden`); callers that need a
 * meaningful icon pass a `title`.
 */

export type IconName =
  | 'arrow'
  | 'calendar'
  | 'chart'
  | 'check'
  | 'chevron'
  | 'clock'
  | 'contact'
  | 'devices'
  | 'link'
  | 'menu'
  | 'message'
  | 'money'
  | 'receipt'
  | 'scissors'
  | 'shield'
  | 'sparkle'
  | 'spinner'
  | 'user-check'
  | 'users'
  | 'x';

const PATHS: Record<IconName, React.ReactNode> = {
  // Points toward the inline-end edge, so it flips automatically in RTL.
  arrow: <path d="M20 12H4m6-6-6 6 6 6" />,
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  chart: <path d="M4 20V10m5 10V4m5 16v-7m5 7V8" />,
  check: <path d="m4 12.5 5 5L20 6.5" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3.5 2" />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="3" />
      <circle cx="12" cy="11" r="2.6" />
      <path d="M7.6 17.5a4.8 4.8 0 0 1 8.8 0" />
    </>
  ),
  devices: (
    <>
      <rect x="2" y="5" width="13" height="10" rx="2" />
      <path d="M5.5 19h6" />
      <rect x="17" y="9" width="5" height="10" rx="1.8" />
    </>
  ),
  link: <path d="M10 13.8a4 4 0 0 0 5.7 0l2.8-2.9a4 4 0 0 0-5.6-5.6l-1 1M14 10.2a4 4 0 0 0-5.7 0l-2.8 2.9a4 4 0 0 0 5.6 5.6l1-1" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  message: <path d="M20.5 11.5a7.5 7.5 0 0 1-10.9 6.7L4 20l1.8-4.4A7.5 7.5 0 1 1 20.5 11.5Z" />,
  money: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="3" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 12h.01M18 12h.01" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" />
      <path d="M9.5 8h5M9.5 12h5" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6.5" r="2.6" />
      <circle cx="6" cy="17.5" r="2.6" />
      <path d="M8.3 7.9 19 18M8.3 16.1 19 6" />
    </>
  ),
  shield: <path d="M12 3.2 5 6v6c0 4.2 2.9 7.6 7 8.8 4.1-1.2 7-4.6 7-8.8V6l-7-2.8Zm-2.6 8.6 2.2 2.2 4-4" />,
  sparkle: <path d="M12 3.5 13.7 9l5.5 1.7-5.5 1.7L12 18l-1.7-5.6L4.8 10.7 10.3 9 12 3.5Z" />,
  spinner: <path d="M12 3a9 9 0 1 0 9 9" />,
  'user-check': (
    <>
      <circle cx="10" cy="8" r="3.4" />
      <path d="M3.8 20a6.4 6.4 0 0 1 12.4 0" />
      <path d="m16.5 10.5 1.8 1.8 3.2-3.4" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.3" />
      <path d="M2.8 20a6.3 6.3 0 0 1 12.4 0" />
      <path d="M16 5.4a3.3 3.3 0 0 1 0 6.2M17.6 15.2A6.3 6.3 0 0 1 21.2 20" />
    </>
  ),
  x: <path d="M6 6l12 12M18 6 6 18" />,
};

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  name: IconName;
  /** Pixel size; the icon is square. */
  size?: number;
  /** Providing a title makes the icon meaningful to assistive technology. */
  title?: string;
};

export function Icon({ name, size = 20, title, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      focusable="false"
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {PATHS[name]}
    </svg>
  );
}
