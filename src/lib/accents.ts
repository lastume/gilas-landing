/**
 * The supporting accent family.
 *
 * Rose remains the brand's primary voice; these four sit beside it so feature
 * icons, chart series, step markers and 3D card details can differ from one
 * another without the page turning into a rainbow. Only plum and teal are new
 * hues — amber and green are the existing status colours promoted into the
 * shared family.
 *
 * Every accent measures at least 4.5:1 against white, against the page
 * background and against its own soft tint, so all three are safe for text.
 * The values mirror the `--color-accent-*` tokens in `globals.css`; these
 * constants exist for the places that need a raw colour (canvas textures,
 * inline SVG fills, WebGL materials) where a CSS variable cannot be resolved.
 */

export type AccentName = 'rose' | 'plum' | 'teal' | 'amber' | 'green';

export type Accent = {
  /** Text/icon colour. */
  fg: string;
  /** Tinted surface behind `fg`. */
  soft: string;
  /** Hairline that reads against white. */
  border: string;
};

export const ACCENTS: Record<AccentName, Accent> = {
  rose: { fg: '#c82c59', soft: '#fceaef', border: '#f3b7c8' },
  plum: { fg: '#6f4a93', soft: '#f3eef8', border: '#d5c2e6' },
  teal: { fg: '#1b7183', soft: '#e7f3f5', border: '#b2d9e1' },
  amber: { fg: '#8f5d0d', soft: '#fbf1e1', border: '#ebd5ae' },
  green: { fg: '#1c7a52', soft: '#e8f3ee', border: '#b6dcc9' },
};

/**
 * The order accents are handed out in when a list has no meaningful accent of
 * its own (the FAQ, the footer columns).
 *
 * Fixed rather than random, and rose-first, so the brand hue still leads and the
 * same item always gets the same colour between renders. Only three entries:
 * cycling all five down a long list is where "colourful" turns into "rainbow".
 */
export const ACCENT_CYCLE: readonly AccentName[] = ['rose', 'plum', 'teal'];

/** The accent for position `index` in a list, wrapping through `ACCENT_CYCLE`. */
export function cycleAccent(index: number): AccentName {
  return ACCENT_CYCLE[index % ACCENT_CYCLE.length]!;
}

/** Tailwind-friendly CSS custom properties for one accent. */
export function accentVars(name: AccentName): React.CSSProperties {
  const accent = ACCENTS[name];
  return {
    '--accent-fg': accent.fg,
    '--accent-soft': accent.soft,
    '--accent-border': accent.border,
  } as React.CSSProperties;
}

/**
 * A radial wash in one accent, for section backgrounds.
 *
 * `strength` is the accent's share of the mix and stays in single digits: these
 * sit behind body text, and anything stronger starts competing with it instead
 * of tinting the page. Returns a `background-image` value.
 */
export function accentWash(
  name: AccentName,
  { strength = 7, size = '55% 45%', at = '50% 50%' }: {
    strength?: number;
    size?: string;
    at?: string;
  } = {},
): string {
  return `radial-gradient(${size} at ${at}, color-mix(in srgb, ${ACCENTS[name].fg} ${strength}%, transparent) 0%, transparent 70%)`;
}
