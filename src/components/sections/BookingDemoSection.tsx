import { AppFrame } from '@/components/product/AppFrame';
import { BookingWidget } from '@/components/product/BookingWidget';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/Section';
import { SAMPLE_SALON } from '@/content/demo';

const NOTES = [
  {
    icon: 'link' as const,
    title: 'یک لینک، همه‌جا',
    body: 'لینک اختصاصی سالن را در بیو اینستاگرام، وضعیت واتساپ یا پاسخ خودکار دایرکت می‌گذارید.',
  },
  {
    icon: 'clock' as const,
    title: 'نوبت شب هم ثبت می‌شود',
    body: 'مشتری نیمه‌شب هم می‌تواند برای روزهای آینده نوبت بگیرد؛ لازم نیست کسی پاسخ تلفن بدهد.',
  },
  {
    icon: 'shield' as const,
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
    <section id="booking" className="section-y bg-surface-muted/45">
      <div className="shell">
        <SectionHeading
          eyebrow="صفحه رزرو مشتری"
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
              <li key={note.title} className="card flex flex-col gap-2 p-4">
                <span className="flex items-center gap-2.5">
                  <Icon name={note.icon} size={18} className="shrink-0 text-primary-action" />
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
