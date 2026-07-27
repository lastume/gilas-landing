'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { HERO, NAV_ITEMS, ROUTES } from '@/content/site';
import { cn } from '@/lib/cn';
import { Logo } from './Logo';

/**
 * Sticky header.
 *
 * RTL specifics: the logo sits at the inline-start edge (right), the nav flows
 * from right to left, and the CTA cluster sits at the inline-end edge (left).
 * All of that comes from normal flex order under `dir="rtl"` — no mirrored
 * margins or `left/right` offsets anywhere.
 *
 * The mobile drawer is a real modal: focus is trapped, Escape closes it, body
 * scroll is locked, and focus returns to the toggle on close.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  /* Solid background + shadow only once the page has scrolled, so the hero
     reads as one uninterrupted surface at rest. */
  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  /* Close the drawer as soon as the viewport is wide enough to show the inline
     nav, otherwise the hidden panel would keep the scroll lock active. */
  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = 'hidden';

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a, button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200',
        condensed
          ? 'border-b border-border bg-background/85 shadow-[var(--shadow-e1)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="shell flex h-18 items-center gap-4">
        <a href="#top" className="rounded-lg" aria-label="گیلاس — بازگشت به بالای صفحه">
          <Logo />
        </a>

        <nav aria-label="ناوبری اصلی" className="hidden flex-1 lg:block">
          <ul className="flex items-center justify-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'inline-flex min-h-10 items-center rounded-lg px-3 text-[0.9375rem] font-medium',
                    'text-text transition-colors duration-200 hover:bg-primary-subtle hover:text-primary-action',
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ms-auto flex items-center gap-2.5 lg:ms-0">
          {/* Visibility is toggled on wrapper elements, never by adding `hidden`
              to a component that already sets its own `display` — those two
              utilities collide and the winner depends on stylesheet order. */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <ButtonLink href={ROUTES.demo} variant="ghost">
              {HERO.secondaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.signup} variant="primary">
              {HERO.primaryCta}
            </ButtonLink>
          </div>

          <div className="lg:hidden">
            <Button
              ref={toggleRef}
              variant="secondary"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? 'بستن منو' : 'باز کردن منو'}
              className="px-3"
            >
              <Icon name={open ? 'x' : 'menu'} size={22} />
            </Button>
          </div>
        </div>
      </div>

      {/* Backdrop. Decorative: the Escape key and the toggle both close the
          drawer, so this is a convenience target only. */}
      <div
        onClick={close}
        aria-hidden="true"
        className={cn(
          'fixed inset-0 top-18 z-40 bg-heading/25 backdrop-blur-[2px] transition-opacity duration-200 lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />

      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal={open || undefined}
        aria-label="منوی موبایل"
        hidden={!open}
        className={cn(
          'fixed inset-x-0 top-18 z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto',
          'border-b border-border bg-surface shadow-[var(--shadow-e3)] lg:hidden',
        )}
      >
        <div className="shell flex flex-col gap-2 py-5">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-b border-border last:border-0">
                <a
                  href={item.href}
                  onClick={close}
                  className="flex min-h-13 items-center justify-between gap-3 rounded-lg px-1 text-base font-medium text-heading"
                >
                  {item.label}
                  <Icon name="arrow" size={18} className="text-text-muted" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-col gap-2.5">
            <ButtonLink href={ROUTES.signup} size="lg" className="w-full">
              {HERO.primaryCta}
            </ButtonLink>
            <ButtonLink href={ROUTES.demo} variant="secondary" size="lg" className="w-full">
              {HERO.secondaryCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
