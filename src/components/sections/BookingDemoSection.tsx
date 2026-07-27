import { AppFrame } from '@/components/product/AppFrame';
import { BookingWidget } from '@/components/product/BookingWidget';
import { IconTile, SectionHeading } from '@/components/ui/Section';
import { SAMPLE_SALON } from '@/content/demo';
import { accentVars, accentWash, type AccentName } from '@/lib/accents';

/* One accent each, matching what the note is about: teal for the link that
   goes everywhere, amber for the after-hours booking (the same hue the page
   uses for "upcoming"), green for the guard that stops a bad time being
   offered. The titles say all three things in words; the hue is rhythm. */
const NOTES: readonly {
  icon: 'link' | 'clock' | 'shield';
  accent: AccentName;
  title: string;
  body: string;
}[] = [
  {
    icon: 'link',
    accent: 'teal',
    title: 'یک لینک، همه‌جا',
    body: 'لینک اختصاصی سالن را در بیو اینستاگرام، وضعیت واتساپ یا پاسخ خودکار دایرکت می‌گذارید.',
  },
  {
    icon: 'clock',
    accent: 'amber',
    title: 'نوبت شب هم ثبت می‌شود',
    body: 'مشتری نیمه‌شب هم می‌تواند برای روزهای آینده نوبت بگیرد؛ لازم نیست کسی پاسخ تلفن بدهد.',
  },
  {
    icon: 'shield',
    accent: 'green',
    title: 'ساعت اشتباه نمایش داده نمی‌شود',
    body: 'ساعت کاری پرسنل، مرخصی، تعطیلی سالن و مدت خدمت پیش از نمایش هر ساعت بررسی می‌شود.',
  },
];

/**
 * The interactive booking demo — the single most persuasive thing on the page,
 * so it comes immediately after the value strip and before the feature list.
 *
 * Unlike the other previews this one is *not* `aria-hidden`: it is a working
 * control, fully reachable by keyboard and screen reader.
 */
export function BookingDemoSection() {
  return (
    <section id="booking" className="section-y relative overflow-hidden bg-surface-muted/45">
      {/* The muted band already separates this section from its neighbours;
          these two washes stop that band from reading as flat grey. Teal leads
          because the booking page is the customer-facing half of the product
          and the whole section is tinted toward it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            accentWash('teal', { strength: 8, size: '50% 55%', at: '96% 0%' }),
            accentWash('rose', { strength: 6, size: '55% 50%', at: '0% 100%' }),
          ].join(', '),
        }}
      />

      <div className="shell relative">
        <SectionHeading
          eyebrow="صفحه رزرو مشتری"
          accent="teal"
          title="همین حالا مثل یک مشتری نوبت بگیرید"
          description="این همان چیزی است که مشتری شما با باز کردن لینک سالن می‌بیند. واقعاً کار می‌کند — خدمت را انتخاب کنید و ببینید ساعت‌های خالی چطور تغییر می‌کنند."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,2.35fr)_minmax(0,1fr)] lg:items-start">
          <div data-reveal>
            <AppFrame
              url={`${SAMPLE_SALON.handle}/booking`}
              label="رزرو نوبت"
              bodyClassName="bg-surface"
            >
              <BookingWidget />
            </AppFrame>
          </div>

          <ul
            data-reveal
            style={{ '--reveal-delay': '120ms' } as React.CSSProperties}
            className="flex flex-col gap-3"
          >
            {NOTES.map((note) => (
              <li
                key={note.title}
                style={accentVars(note.accent)}
                className="card lift-accent flex flex-col gap-2 p-4"
              >
                <span className="flex items-center gap-2.5">
                  <IconTile name={note.icon} accent={note.accent} size={16} box="size-8" />
                  <span className="text-sm font-bold text-heading">{note.title}</span>
                </span>
                <span className="text-[0.8125rem] leading-loose text-text-muted">{note.body}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
