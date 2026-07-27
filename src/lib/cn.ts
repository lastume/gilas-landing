/**
 * Minimal class joiner. `clsx`/`tailwind-merge` would be ~3KB for behaviour this
 * page does not need: no conditional class conflicts are resolved at runtime.
 */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
