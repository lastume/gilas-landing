'use client';

import { useEffect } from 'react';

/**
 * Scroll-reveal without an animation library.
 *
 * A single IntersectionObserver flips `data-visible` on every `[data-reveal]`
 * element once, then unobserves it. The actual transition lives in CSS
 * (`globals.css`), which keeps the JS cost at a few hundred bytes and lets
 * `prefers-reduced-motion` neutralise it without any JS branching.
 *
 * `js-motion` is added to <html> here rather than in the markup, so a visitor
 * without JS (or a crawler) always sees fully opaque content.
 */
export function useReveal(): void {
  useEffect(() => {
    const root = document.documentElement;

    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    root.classList.add('js-motion');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.visible = 'true';
          observer.unobserve(entry.target);
        }
      },
      // Fire slightly before the element is fully in view (UUPM: `top 90%`).
      { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
    );

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    targets.forEach((el) => observer.observe(el));

    /**
     * Failsafe. Content is hidden by CSS as soon as `js-motion` is set, so if
     * anything ever prevented the observer from firing, that content would stay
     * invisible. This reveals any element that has scrolled past the viewport's
     * bottom edge but was never marked — a no-op in normal operation, and cheap
     * insurance against a decorative effect hiding real copy.
     */
    const sweep = () => {
      for (const el of targets) {
        if (el.dataset.visible === 'true') continue;
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.dataset.visible = 'true';
          observer.unobserve(el);
        }
      }
    };
    const sweepTimer = window.setInterval(sweep, 2000);

    return () => {
      window.clearInterval(sweepTimer);
      observer.disconnect();
      root.classList.remove('js-motion');
    };
  }, []);
}
