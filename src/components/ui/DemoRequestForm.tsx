'use client';

import { useId, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { faMobile, normalizeIranMobile, toFa } from '@/lib/fa';

/**
 * Demo-request form.
 *
 * No backend exists for this landing page, so the form is deliberately honest
 * about it: submission is handled locally, and the success panel says in plain
 * Persian that the number has not been sent anywhere yet and tells the visitor
 * what to do instead. Pretending a request was received would be worse than
 * saying nothing.
 *
 * When an endpoint does exist, `submit()` is the single place to change.
 *
 * States implemented: idle → validating → submitting → success, plus a real
 * (reachable) failure state for a number already submitted in this session.
 */

type Status = 'idle' | 'submitting' | 'success' | 'error';
type Errors = { salon?: string; mobile?: string };

export function DemoRequestForm() {
  const uid = useId();
  const [salon, setSalon] = useState('');
  const [mobile, setMobile] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const submitted = useRef<Set<string>>(new Set());
  const savedMobile = useRef('');

  function validate(): Errors {
    const next: Errors = {};
    if (salon.trim().length < 2) next.salon = 'نام سالن را وارد کنید.';
    if (!normalizeIranMobile(mobile))
      next.mobile = 'شماره موبایل معتبر نیست. مثال: ۰۹۱۲۱۲۳۴۵۶۷';
    return next;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const national = normalizeIranMobile(mobile)!;

    if (submitted.current.has(national)) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      submitted.current.add(national);
      savedMobile.current = national;
      setStatus('success');
    }, 800);
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-3 rounded-xl border border-status-done/30 bg-status-done-soft/60 p-5"
      >
        <span className="flex items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-status-done text-white">
            <Icon name="check" size={18} />
          </span>
          <span className="text-base font-bold text-heading">اطلاعات شما ثبت شد</span>
        </span>

        <p className="num text-sm text-text">
          {salon.trim()} — {faMobile(savedMobile.current)}
        </p>

        <p className="rounded-lg border border-border bg-surface p-3 text-[0.8125rem] leading-loose text-text">
          <strong className="block font-semibold text-heading">
            توجه: این فرم فعلاً به سامانه پشتیبانی وصل نیست.
          </strong>
          اطلاعات شما فقط در همین مرورگر و تا بستن صفحه نگه داشته می‌شود و برای ما ارسال
          نشده است. تا وقتی این بخش فعال شود، از دکمه «ساخت پنل سالن» استفاده کنید.
        </p>

        <Button
          variant="secondary"
          onClick={() => {
            setStatus('idle');
            setSalon('');
            setMobile('');
          }}
        >
          ثبت شماره دیگر
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <TextField
        id={`${uid}-salon`}
        label="نام سالن"
        value={salon}
        onChange={(value) => {
          setSalon(value);
          if (errors.salon) setErrors((e) => ({ ...e, salon: undefined }));
        }}
        error={errors.salon}
        autoComplete="organization"
        placeholder="مثلاً سالن زیبایی نیلا"
      />

      <TextField
        id={`${uid}-mobile`}
        label="شماره موبایل"
        value={mobile}
        onChange={(value) => {
          setMobile(value);
          if (errors.mobile) setErrors((e) => ({ ...e, mobile: undefined }));
          if (status === 'error') setStatus('idle');
        }}
        error={errors.mobile}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="۰۹۱۲۱۲۳۴۵۶۷"
        hint="فقط برای تماس درباره دمو استفاده می‌شود."
      />

      {status === 'error' ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-primary-border bg-primary-subtle p-3 text-[0.8125rem] text-primary-hover"
        >
          <Icon name="x" size={15} className="mt-0.5 shrink-0" />
          این شماره را همین حالا در این صفحه ثبت کرده‌اید. اگر شماره دیگری دارید وارد کنید.
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        loading={status === 'submitting'}
        loadingLabel="در حال ثبت…"
        withArrow
        className="w-full"
      >
        درخواست دمو
      </Button>

      <p className="text-[0.75rem] leading-relaxed text-text-muted">
        فقط همین دو فیلد لازم است؛ {toFa(2)} فیلد، بدون ساخت حساب کاربری.
      </p>
    </form>
  );
}

function TextField({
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
      <label htmlFor={id} className="text-sm font-medium text-heading">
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
          'min-h-13 rounded-lg border bg-surface px-4 text-[0.9375rem] text-heading transition-colors duration-200',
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
