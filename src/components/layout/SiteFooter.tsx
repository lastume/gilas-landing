import { Icon } from '@/components/ui/Icon';
import { BRAND, FOOTER } from '@/content/site';
import { toFa } from '@/lib/fa';
import { Logo } from './Logo';

export function SiteFooter() {
  const year = toFa(1404);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="shell grid gap-10 py-14 md:grid-cols-[minmax(0,1.6fr)_repeat(2,minmax(0,1fr))] md:gap-12">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-md text-sm leading-loose text-text-muted">{FOOTER.about}</p>
        </div>

        {FOOTER.columns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
            <h2 className="text-sm font-bold text-heading">{column.title}</h2>
            <ul className="flex flex-col gap-1">
              {column.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md text-sm text-text-muted transition-colors duration-200 hover:text-primary-action"
                  >
                    <Icon name="chevron" size={14} className="-rotate-90 text-primary-border" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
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
