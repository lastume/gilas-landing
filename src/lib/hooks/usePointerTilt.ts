'use client';

import { useCallback, useEffect, useRef } from 'react';
import { useHasFinePointer, usePrefersReducedMotion } from './useMediaFlags';

type TiltOptions = {
  /** Maximum rotation on each axis, in degrees. */
  max?: number;
  /** How strongly the tilt is damped toward the target each frame (0–1). */
  damping?: number;
};

/**
 * Real 3D parallax for the hero's layered product cards using CSS `perspective`
 * + `preserve-3d` — no WebGL, no animation library, ~1KB.
 *
 * The hook writes two custom properties on the container (`--tilt-x` /
 * `--tilt-y`) plus a normalised pointer offset (`--px` / `--py`) that child
 * layers multiply by their own depth factor. Values are interpolated inside a
 * single rAF loop that only runs while the pointer is over the element.
 *
 * Disabled entirely for coarse pointers and `prefers-reduced-motion`, so touch
 * users get the same static composition (nothing is hover-only).
 */
export function usePointerTilt<T extends HTMLElement>({
  max = 6,
  damping = 0.12,
}: TiltOptions = {}) {
  const ref = useRef<T | null>(null);
  const frame = useRef<number | null>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useHasFinePointer();
  const enabled = finePointer && !reducedMotion;

  const tick = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    const cur = current.current;
    const tgt = target.current;
    cur.x += (tgt.x - cur.x) * damping;
    cur.y += (tgt.y - cur.y) * damping;

    el.style.setProperty('--px', cur.x.toFixed(4));
    el.style.setProperty('--py', cur.y.toFixed(4));
    el.style.setProperty('--tilt-y', `${(cur.x * max).toFixed(3)}deg`);
    el.style.setProperty('--tilt-x', `${(-cur.y * max).toFixed(3)}deg`);

    const settled = Math.abs(tgt.x - cur.x) < 0.001 && Math.abs(tgt.y - cur.y) < 0.001;
    if (settled) {
      frame.current = null;
      el.style.removeProperty('will-change');
      return;
    }
    frame.current = requestAnimationFrame(tick);
  }, [damping, max]);

  const start = useCallback(() => {
    if (frame.current !== null) return;
    ref.current?.style.setProperty('will-change', 'transform');
    frame.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;

    const onPointerMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      // Normalise to −1…1 around the element's centre.
      target.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      target.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      start();
    };

    const onLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
      start();
    };

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onLeave);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [enabled, start]);

  return { ref, enabled } as const;
}
