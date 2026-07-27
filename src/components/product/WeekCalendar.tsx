'use client';

import { useId, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import {
  CALENDAR_END_HOUR,
  CALENDAR_START_HOUR,
  STAFF,
  WEEK_APPOINTMENTS,
  WEEK_DAYS,
  serviceById,
  staffById,
} from '@/content/demo';
import { ACCENTS, accentVars, type AccentName } from '@/lib/accents';
import { toFa } from '@/lib/fa';
import { StatusChip } from './StatusChip';

/**
 * Weekly booking calendar (Feature 5.1) with a working staff filter.
 *
 * RTL: because the grid is laid out with normal flow inside `dir="rtl"`, شنبه
 * lands in the right-most column and the week reads right-to-left — no
 * reversed arrays or mirrored positioning.
 *
 * The grid is CSS-grid based with an explicit row per hour, so an appointment's
 * placement is `grid-row: start / span duration` — no absolute pixel maths that
 * would break at narrow widths.
 */

const HOURS = Array.from(
  { length: CALENDAR_END_HOUR - CALENDAR_START_HOUR },
  (_, i) => CALENDAR_START_HOUR + i,
);

/** Converts `"13:30"` into a 1-based grid row within the visible hour window. */
function toRow(start: string): number {
  const [h = '0', m = '0'] = start.split(':');
  return (Number(h) - CALENDAR_START_HOUR) * 2 + (Number(m) >= 30 ? 1 : 0) + 1;
}

export function WeekCalendar() {
  const uid = useId();
  const [staffFilter, setStaffFilter] = useState<string | null>(null);

  const visible = staffFilter
    ? WEEK_APPOINTMENTS.filter((a) => a.staffId === staffFilter)
    : WEEK_APPOINTMENTS;

  return (
    <div className="flex flex-col">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
        <div className="flex items-center gap-1.5">
          <Icon name="calendar" size={16} className="text-primary-action" />
          <span className="num text-[0.8125rem] font-bold text-heading">
            هفته ۱۲ تا ۱۷ مرداد
          </span>
        </div>

        {/* Staff filter. Radios so arrow keys move between options. */}
        <fieldset className="ms-auto flex flex-wrap items-center gap-1.5">
          <legend className="sr-only">فیلتر بر اساس پرسنل</legend>
          <FilterChip
            name={`${uid}-filter`}
            checked={staffFilter === null}
            onChange={() => setStaffFilter(null)}
            label="همه پرسنل"
          />
          {STAFF.map((s) => (
            <FilterChip
              key={s.id}
              name={`${uid}-filter`}
              checked={staffFilter === s.id}
              onChange={() => setStaffFilter(s.id)}
              label={s.name}
              accent={s.accent}
              withDot
            />
          ))}
        </fieldset>
      </div>

      {/* The calendar scrolls inside its own container so a narrow viewport
          never produces horizontal page overflow. `tabIndex` makes that scroll
          reachable with the keyboard (WCAG 2.1.1). */}
      <div
        role="region"
        aria-label="شبکه تقویم هفتگی — برای دیدن همه روزها بپیمایید"
        tabIndex={0}
        className="overflow-x-auto overscroll-x-contain"
      >
        <div className="min-w-[46rem] p-3">
          {/* Day header */}
          <div className="grid grid-cols-[3rem_repeat(6,minmax(0,1fr))] gap-1.5">
            <span aria-hidden="true" />
            {WEEK_DAYS.map((d) => (
              <div key={d.short} className="pb-1.5 text-center">
                <p className="text-[0.75rem] font-bold text-heading">{d.short}</p>
                <p className="num text-[0.625rem] text-text-muted">{d.date}</p>
              </div>
            ))}
          </div>

          {/* Body: hour gutter + one column per day */}
          <div className="grid grid-cols-[3rem_repeat(6,minmax(0,1fr))] gap-1.5">
            {/* Hour labels */}
            <div
              className="grid"
              style={{ gridTemplateRows: `repeat(${HOURS.length}, 3rem)` }}
            >
              {HOURS.map((h) => (
                <span
                  key={h}
                  className="num -translate-y-1.5 text-[0.625rem] text-text-muted"
                >
                  {toFa(`${h}:00`)}
                </span>
              ))}
            </div>

            {WEEK_DAYS.map((_, dayIndex) => (
              <div
                key={dayIndex}
                className="relative grid rounded-md bg-surface-muted/35"
                // Two half-hour rows per hour give 30-minute placement accuracy.
                style={{ gridTemplateRows: `repeat(${HOURS.length * 2}, 1.5rem)` }}
              >
                {/* Hour rules */}
                {HOURS.map((h, i) => (
                  <span
                    key={h}
                    aria-hidden="true"
                    className="col-start-1 border-t border-border/70"
                    style={{ gridRow: `${i * 2 + 1} / span 2` }}
                  />
                ))}

                {visible
                  .filter((a) => a.day === dayIndex)
                  .map((appointment) => {
                    const service = serviceById(appointment.serviceId);
                    const staff = staffById(appointment.staffId);
                    const accent = ACCENTS[staff?.accent ?? 'rose'];
                    // Floor at two half-hour rows: a 30-minute service in a
                    // single 24px row leaves no space for the customer's name.
                    // Real calendars pad short events for the same reason.
                    const span = Math.max(2, Math.round((service?.duration ?? 60) / 30));
                    const dimmed =
                      appointment.status === 'cancelled' || appointment.status === 'absent';

                    return (
                      <div
                        key={appointment.id}
                        className={cn(
                          'col-start-1 m-0.5 overflow-hidden rounded-md border-s-[3px] px-1.5 py-1',
                          'shadow-[var(--shadow-e1)]',
                          dimmed && 'opacity-65',
                        )}
                        /* A 6% wash of the stylist's colour behind each block,
                           not just a spine: at this size the 3px edge alone was
                           easy to miss, and a tinted block makes whose day is
                           whose readable across the whole week without any
                           extra ink. Heading text stays ≥16:1 on all three. */
                        style={{
                          gridRow: `${toRow(appointment.start)} / span ${span}`,
                          borderInlineStartColor: accent.fg,
                          backgroundColor: `color-mix(in srgb, ${accent.fg} 6%, var(--color-surface))`,
                        }}
                      >
                        <p
                          className="num text-[0.5625rem] font-bold"
                          style={{ color: accent.fg }}
                        >
                          {toFa(appointment.start)}
                        </p>
                        <p
                          className={cn(
                            'truncate text-[0.625rem] font-semibold text-heading',
                            dimmed && 'line-through decoration-1',
                          )}
                        >
                          {appointment.customer}
                        </p>
                        {span > 2 ? (
                          <>
                            <p className="truncate text-[0.5625rem] text-text-muted">
                              {service?.name}
                            </p>
                            <StatusChip status={appointment.status} className="mt-1" />
                          </>
                        ) : null}
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="border-t border-border px-4 py-2.5 text-[0.75rem] text-text-muted">
        رنگ نوار کنار هر نوبت، پرسنل آن نوبت را نشان می‌دهد و برچسب وضعیت جدا از رنگ خوانده
        می‌شود.
      </p>
    </div>
  );
}

function FilterChip({
  name,
  checked,
  onChange,
  label,
  accent = 'rose',
  withDot = false,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  accent?: AccentName;
  withDot?: boolean;
}) {
  return (
    <label
      /* Checked chips light up in the stylist's own colour rather than always in
         rose, so the filter and the blocks it filters agree. The tints come from
         the accent family rather than an ad-hoc mix, which is what guarantees
         the label stays ≥4.58:1 on whichever hue it lands on. */
      style={accentVars(accent)}
      className={cn(
        'inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[0.75rem] transition-colors duration-200',
        checked
          ? 'tile-accent border-[var(--accent-fg)] font-semibold text-[var(--accent-fg)]'
          : 'tile-accent-hover border-border text-text-muted hover:border-[var(--accent-border)] hover:text-[var(--accent-fg)]',
      )}
    >
      <input type="radio" name={name} className="sr-only" checked={checked} onChange={onChange} />
      {withDot ? (
        <span
          aria-hidden="true"
          className="size-2 shrink-0 rounded-full bg-[var(--accent-fg)]"
        />
      ) : null}
      {label}
    </label>
  );
}
