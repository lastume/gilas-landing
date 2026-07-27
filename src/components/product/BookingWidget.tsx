'use client';

import { useId, useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import {
  BOOKING_DAYS,
  BOOKING_SLOTS,
  SAMPLE_SALON,
  SERVICES,
  STAFF,
  serviceById,
  staffById,
} from '@/content/demo';
import { accentVars, type AccentName } from '@/lib/accents';
import { faMobile, faToman, normalizeIranMobile, toFa } from '@/lib/fa';

/**
 * A working replica of the customer-facing booking flow (Epic 4).
 *
 * Everything is real client-side state: choosing a service narrows the staff
 * list to the people who actually perform it, choosing a stylist and a day
 * narrows the times to that person's genuinely free slots, and a fully booked
 * day cannot be selected at all. That is the product's core promise — no
 * double-booking — demonstrated rather than asserted.
 *
 * Selection controls are native radio inputs, so arrow-key navigation, grouping
 * and the checked state all come from the platform. Nothing here is hover-only.
 *
 * No request is made and no appointment is created: the success panel says so
 * explicitly.
 */

type Step = 1 | 2 | 3;

const STEP_TITLES: Record<Step, string> = {
  1: 'خدمت را انتخاب کنید',
  2: 'آرایشگر و زمان را انتخاب کنید',
  3: 'نام و شماره تماس',
};

type Errors = { name?: string; mobile?: string };

export function BookingWidget() {
  const uid = useId();
  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState<string>('color');
  const [staffId, setStaffId] = useState<string | null>(null);
  const [dayId, setDayId] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const service = serviceById(serviceId);
  const eligibleStaff = useMemo(
    () => STAFF.filter((s) => service?.staffIds.includes(s.id)),
    [service],
  );

  const slots = staffId && dayId ? (BOOKING_SLOTS[`${dayId}|${staffId}`] ?? []) : [];
  const day = BOOKING_DAYS.find((d) => d.id === dayId);
  const staff = staffId ? staffById(staffId) : undefined;

  function chooseService(id: string) {
    setServiceId(id);
    // A different service can be performed by different people, so anything
    // downstream of the choice is no longer valid.
    setStaffId(null);
    setDayId(null);
    setSlot(null);
  }

  function chooseStaff(id: string) {
    setStaffId(id);
    setSlot(null);
  }

  function chooseDay(id: string) {
    setDayId(id);
    setSlot(null);
  }

  function submit() {
    const nextErrors: Errors = {};
    if (name.trim().length < 3) nextErrors.name = 'نام و نام خانوادگی را کامل وارد کنید.';
    if (!normalizeIranMobile(mobile))
      nextErrors.mobile = 'شماره موبایل معتبر نیست. مثال: ۰۹۱۲۱۲۳۴۵۶۷';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    // Deliberate local delay so the loading state is visible; nothing is sent.
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 700);
  }

  function reset() {
    setStep(1);
    setStaffId(null);
    setDayId(null);
    setSlot(null);
    setName('');
    setMobile('');
    setErrors({});
    setConfirmed(false);
  }

  const canContinue = step === 1 ? Boolean(serviceId) : Boolean(staffId && dayId && slot);

  if (confirmed) {
    return (
      <div className="p-5 sm:p-8">
        <div
          role="status"
          className="mx-auto flex max-w-lg flex-col items-center gap-4 text-center"
        >
          <span className="grid size-14 place-items-center rounded-full bg-status-done-soft text-status-done">
            <Icon name="check" size={26} />
          </span>
          <h3 className="text-h3 text-heading">نوبت شما ثبت شد</h3>

          <dl className="w-full divide-y divide-border rounded-xl border border-border bg-surface-muted/50 text-start text-sm">
            <Row label="سالن" value={SAMPLE_SALON.name} />
            <Row label="خدمت" value={service?.name ?? '—'} />
            <Row label="آرایشگر" value={staff?.name ?? '—'} />
            <Row
              label="زمان"
              value={`${day?.weekday} ${day?.date} — ساعت ${toFa(slot ?? '')}`}
            />
            <Row label="به نام" value={name.trim()} />
            <Row
              label="شماره تماس"
              value={faMobile(normalizeIranMobile(mobile) ?? mobile)}
            />
            <Row label="مبلغ خدمت" value={faToman(service?.price ?? 0)} />
          </dl>

          <p className="flex items-start gap-2 rounded-lg border border-primary-border bg-primary-subtle p-3 text-start text-[0.8125rem] leading-relaxed text-text">
            <Icon name="message" size={16} className="mt-1 shrink-0 text-primary-action" />
            <span>
              در سالن واقعی، همین‌جا پیامک تأیید برای مشتری و پیامک نوبت جدید برای مدیر سالن
              ارسال می‌شود و نوبت بلافاصله در تقویم پنل می‌نشیند.
              <strong className="mt-1 block font-semibold text-primary-hover">
                این بخش یک نمایش آزمایشی است: هیچ نوبتی ثبت نشد و هیچ پیامکی ارسال نشد.
              </strong>
            </span>
          </p>

          <Button variant="secondary" onClick={reset}>
            یک‌بار دیگر امتحان کنید
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      {/* ------------------------------- Steps ------------------------------- */}
      <div className="border-b border-border p-4 sm:p-6 lg:border-b-0 lg:border-e">
        {/* Progress. `aria-current` marks the active step for screen readers;
            the numbers and labels carry the meaning, not the colour. */}
        <ol className="mb-6 flex items-center gap-2">
          {([1, 2, 3] as const).map((n, index) => {
            const state = n === step ? 'current' : n < step ? 'done' : 'todo';
            return (
              <li key={n} className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  aria-current={state === 'current' ? 'step' : undefined}
                  className={cn(
                    'grid size-7 shrink-0 place-items-center rounded-full text-[0.75rem] font-bold transition-colors duration-200',
                    state === 'current' && 'bg-primary-action text-text-inverse shadow-[var(--shadow-brand)]',
                    state === 'done' &&
                      'border border-status-done/30 bg-status-done-soft text-status-done',
                    state === 'todo' && 'border border-border-strong text-text-muted',
                  )}
                >
                  {state === 'done' ? <Icon name="check" size={14} /> : toFa(n)}
                </span>
                <span
                  className={cn(
                    'hidden truncate text-[0.8125rem] sm:block',
                    state === 'current' ? 'font-semibold text-heading' : 'text-text-muted',
                  )}
                >
                  {STEP_TITLES[n]}
                </span>
                {/* The connector fills in behind you: green once the step it
                    leaves is done, plain border otherwise. Progress is visible
                    without reading the numbers. */}
                {index < 2 ? (
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-px min-w-3 flex-1 transition-colors duration-200',
                      state === 'done' ? 'bg-status-done/45' : 'bg-border',
                    )}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>

        {/* Announce step transitions to assistive technology. */}
        <p aria-live="polite" className="sr-only">
          مرحله {toFa(step)} از ۳: {STEP_TITLES[step]}
        </p>

        {step === 1 ? (
          <fieldset>
            <legend className="mb-3 text-sm font-bold text-heading">{STEP_TITLES[1]}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <Choice
                  key={s.id}
                  name={`${uid}-service`}
                  checked={serviceId === s.id}
                  onChange={() => chooseService(s.id)}
                  title={s.name}
                  meta={`${faToman(s.price)} · ${toFa(s.duration)} دقیقه`}
                />
              ))}
            </div>
          </fieldset>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-5">
            <fieldset>
              <legend className="mb-3 text-sm font-bold text-heading">آرایشگر</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {eligibleStaff.map((s) => (
                  <Choice
                    key={s.id}
                    name={`${uid}-staff`}
                    checked={staffId === s.id}
                    onChange={() => chooseStaff(s.id)}
                    title={s.name}
                    meta={s.role}
                    accent={s.accent}
                  />
                ))}
              </div>
              <p className="mt-2 text-[0.75rem] text-text-muted">
                فقط پرسنلی نمایش داده می‌شود که «{service?.name}» را ارائه می‌دهد.
              </p>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-bold text-heading">روز</legend>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {BOOKING_DAYS.map((d) => (
                  <label
                    key={d.id}
                    className={cn(
                      'flex cursor-pointer flex-col items-center gap-0.5 rounded-lg border p-2 text-center transition-colors duration-200',
                      d.full
                        ? 'cursor-not-allowed border-border bg-surface-muted/60 text-placeholder'
                        : dayId === d.id
                          ? 'border-primary-action bg-primary-soft text-primary-action'
                          : 'border-border text-text hover:border-primary-border hover:bg-primary-subtle',
                    )}
                  >
                    <input
                      type="radio"
                      name={`${uid}-day`}
                      className="sr-only"
                      checked={dayId === d.id}
                      disabled={d.full}
                      onChange={() => chooseDay(d.id)}
                    />
                    <span className="text-[0.75rem] font-semibold">{d.weekday}</span>
                    <span className="num text-[0.6875rem]">{d.date}</span>
                    {d.full ? <span className="text-[0.5625rem]">تکمیل</span> : null}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-3 text-sm font-bold text-heading">ساعت خالی</legend>
              {!staffId || !dayId ? (
                <p className="rounded-lg border border-dashed border-border-strong p-4 text-center text-[0.8125rem] text-text-muted">
                  ابتدا آرایشگر و روز را انتخاب کنید.
                </p>
              ) : slots.length === 0 ? (
                <p className="rounded-lg border border-dashed border-border-strong p-4 text-center text-[0.8125rem] text-text-muted">
                  برای {staff?.name} در این روز ساعت خالی نمانده. روز دیگری را امتحان کنید.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((time) => (
                    <label
                      key={time}
                      className={cn(
                        'num flex min-h-11 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-colors duration-200',
                        slot === time
                          ? 'border-primary-action bg-primary-action text-text-inverse'
                          : 'border-border text-heading hover:border-primary-border hover:bg-primary-subtle',
                      )}
                    >
                      <input
                        type="radio"
                        name={`${uid}-slot`}
                        className="sr-only"
                        checked={slot === time}
                        onChange={() => setSlot(time)}
                      />
                      {toFa(time)}
                    </label>
                  ))}
                </div>
              )}
            </fieldset>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-4">
            <p className="text-sm font-bold text-heading">{STEP_TITLES[3]}</p>
            <Field
              id={`${uid}-name`}
              label="نام و نام خانوادگی"
              value={name}
              onChange={setName}
              error={errors.name}
              autoComplete="name"
              placeholder="مثلاً مینا شریفی"
            />
            <Field
              id={`${uid}-mobile`}
              label="شماره موبایل"
              value={mobile}
              onChange={setMobile}
              error={errors.mobile}
              inputMode="numeric"
              autoComplete="tel"
              type="tel"
              placeholder="۰۹۱۲۱۲۳۴۵۶۷"
              hint="پیامک تأیید نوبت به همین شماره فرستاده می‌شود."
            />
            <p className="text-[0.75rem] leading-relaxed text-text-muted">
              برای گرفتن نوبت لازم نیست حساب کاربری بسازید؛ همین دو فیلد کافی است.
            </p>
          </div>
        ) : null}

        {/* Navigation. Stacked and full-width on phones so both actions are
            comfortable thumb targets; side by side from `sm` up, with the
            forward action at the inline-end edge. */}
        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
          {step > 1 ? (
            <Button
              variant="secondary"
              onClick={() => setStep((s) => (s - 1) as Step)}
              className="w-full sm:w-auto"
            >
              مرحله قبل
            </Button>
          ) : null}

          {step < 3 ? (
            <Button
              withArrow
              onClick={() => setStep((s) => (s + 1) as Step)}
              disabled={!canContinue}
              className="w-full sm:ms-auto sm:w-auto"
            >
              ادامه
            </Button>
          ) : (
            <Button
              onClick={submit}
              loading={submitting}
              loadingLabel="در حال ثبت…"
              className="w-full sm:ms-auto sm:w-auto"
            >
              ثبت نوبت
            </Button>
          )}
        </div>
      </div>

      {/* ------------------------------ Summary ------------------------------ */}
      <aside className="bg-surface-muted/45 p-4 sm:p-6" aria-label="خلاصه نوبت">
        <p className="text-sm font-bold text-heading">{SAMPLE_SALON.name}</p>
        <p className="num mt-0.5 text-[0.75rem] text-text-muted">
          {SAMPLE_SALON.handle} · ساعت کاری {SAMPLE_SALON.hours}
        </p>

        <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface text-sm">
          <Row label="خدمت" value={service?.name ?? '—'} />
          <Row label="مدت" value={service ? `${toFa(service.duration)} دقیقه` : '—'} />
          <Row label="آرایشگر" value={staff?.name ?? 'انتخاب نشده'} />
          <Row
            label="زمان"
            value={day && slot ? `${day.weekday} ${day.date} — ${toFa(slot)}` : 'انتخاب نشده'}
          />
        </dl>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-primary-border bg-primary-subtle px-3 py-2.5">
          <span className="text-[0.8125rem] font-medium text-text">مبلغ خدمت</span>
          <span className="num text-sm font-bold text-primary-action">
            {faToman(service?.price ?? 0)}
          </span>
        </div>

        <ul className="mt-4 flex flex-col gap-2 text-[0.75rem] text-text-muted">
          {[
            'ساعت‌های نمایش‌داده‌شده واقعاً خالی هستند.',
            'مرخصی و ساعت غیرکاری پرسنل حساب شده است.',
            'روز تکمیل‌شده قابل انتخاب نیست.',
          ].map((line) => (
            <li key={line} className="flex items-start gap-1.5">
              <Icon name="check" size={13} className="mt-1 shrink-0 text-status-done" />
              {line}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

/* ------------------------------- Sub-components ------------------------------ */

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2">
      <dt className="shrink-0 text-[0.75rem] text-text-muted">{label}</dt>
      <dd className="num min-w-0 truncate text-[0.8125rem] font-semibold text-heading">{value}</dd>
    </div>
  );
}

function Choice({
  name,
  checked,
  onChange,
  title,
  meta,
  accent = 'rose',
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  meta: string;
  accent?: AccentName;
}) {
  return (
    <label
      /* Picking a stylist selects the card in *that* stylist's colour, so the
         choice matches the coloured blocks the same person has in the calendar
         mockup. Service cards carry no stylist and fall back to rose. */
      style={accentVars(accent)}
      className={cn(
        'flex min-h-14 cursor-pointer items-center gap-2.5 rounded-lg border p-3 transition-colors duration-200',
        checked
          ? 'tile-accent border-[var(--accent-fg)]'
          : 'tile-accent-hover border-border hover:border-[var(--accent-border)]',
      )}
    >
      <input type="radio" name={name} className="sr-only" checked={checked} onChange={onChange} />
      <span
        aria-hidden="true"
        className={cn(
          'grid size-4 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200',
          checked ? 'border-[var(--accent-fg)]' : 'border-border-strong',
        )}
      >
        {checked ? <span className="block size-2 rounded-full bg-[var(--accent-fg)]" /> : null}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[0.8125rem] font-semibold text-heading">{title}</span>
        <span className="num block truncate text-[0.6875rem] text-text-muted">{meta}</span>
      </span>
    </label>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = 'text',
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  type?: string;
  inputMode?: 'numeric' | 'text';
  autoComplete?: string;
  placeholder?: string;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.8125rem] font-medium text-heading">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={cn(error ? errorId : '', hint ? hintId : '').trim() || undefined}
        dir="auto"
        className={cn(
          'min-h-12 rounded-lg border bg-surface px-3.5 text-sm text-heading transition-colors duration-200',
          error ? 'border-primary-action bg-primary-subtle' : 'border-border-strong',
        )}
        {...rest}
      />
      {hint && !error ? (
        <p id={hintId} className="text-[0.75rem] text-text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[0.75rem] font-medium text-primary-hover"
        >
          <Icon name="x" size={13} className="shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
