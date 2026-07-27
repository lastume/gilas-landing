import { Icon } from '@/components/ui/Icon';
import { BRAND, FOOTER } from '@/content/site';
import { accentVars, accentWash, cycleAccent } from '@/lib/accents';
import { toFa } from '@/lib/fa';
import { Logo } from './Logo';

export function SiteFooter() {
  const year = toFa(1404);

  return (
    <footer className="relative border-t border-border bg-surface">
      {/* The seam between the page and the footer is the page's three supporting
          hues rather than a flat rule — the last piece of colour on the way
          out, and the cheapest way to stop the footer reading as a grey slab. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-0.5"
        style={{
          backgroundImage:
            'linear-gradient(to left, transparent, var(--color-accent-rose-border) 22%, var(--color-accent-plum-border) 50%, var(--color-accent-teal-border) 78%, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: accentWash('rose', { strength: 5, size: '45% 60%', at: '2% 0%' }),
        }}
      />

      <div className="shell relative grid gap-10 py-14 md:grid-cols-[minmax(0,1.6fr)_repeat(2,minmax(0,1fr))] md:gap-12">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-md text-sm leading-loose text-text-muted">{FOOTER.about}</p>
        </div>

        {FOOTER.columns.map((column, index) => {
          /* One hue per column: the chevrons and the hover colour move together,
             so the two navs are distinguishable without headings alone. */
          const accent = cycleAccent(index + 1);
          return (
            <nav
              key={column.title}
              aria-label={column.title}
              style={accentVars(accent)}
              className="flex flex-col gap-3"
            >
              <h2 className="text-sm font-bold text-heading">{column.title}</h2>
              <span aria-hidden="true" className="rule-accent -mt-1 block h-px w-16" />
              <ul className="flex flex-col gap-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm text-text-muted transition-colors duration-200 hover:text-[var(--accent-fg)]"
                    >
                      <Icon
                        name="chevron"
                        size={14}
                        className="-rotate-90 text-[var(--accent-border)]"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </div>

      <div className="relative border-t border-border">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} — {BRAND.name}. تمام حقوق محفوظ است.
          </p>
          <p>
            نمونه‌های نمایش‌داده‌شده در این صفحه با داده‌های فرضی ساخته شده‌اند و به سالن واقعی
            تعلق ندارند.
          </p>
        </div>
      </div>
    </footer>
  );
}
