/**
 * Skip link. Visually hidden until focused, then pinned to the inline-start
 * (right) edge — the natural first stop for a keyboard user in an RTL layout.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-100 focus:rounded-lg focus:bg-primary-action focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-text-inverse"
    >
      رفتن به محتوای اصلی
    </a>
  );
}
