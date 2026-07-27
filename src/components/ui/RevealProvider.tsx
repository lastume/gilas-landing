'use client';

import { useReveal } from '@/lib/hooks/useReveal';

/**
 * Mounts the page-wide scroll-reveal observer. Renders nothing, so the sections
 * themselves can stay server components and ship no JS of their own.
 */
export function RevealProvider() {
  useReveal();
  return null;
}
