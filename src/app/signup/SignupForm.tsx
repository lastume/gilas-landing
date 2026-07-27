'use client';

import { useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';
import { faMobile, normalizeIranMobile } from '@/lib/fa';

/**
 * First step of Feature 1.1 (register with a mobile number).
 *
 * Validates exactly what the backlog requires — a valid Iranian mobile number
 * and a salon name — then stops, because there is no account service to call.
 * The success panel names that limitation instead of implying a code was sent.
 */

type Status = 'idle' | 'submitting' | 'done';
type Errors = { mobile?: string; salon?: string };

export function SignupForm() {
  const uid = useId();
  const [mobile, setMobile] = useState('');
  const [salon, setSalon] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: Errors = {};
    if (!normalizeIranMobile(mobile))
      next.mobile = 'شماره موبایل معتبر نیست. مثال: ۰۹۱۲۱۲۳۴۵۶۷';
    if (salon.trim().length < 2) next.salon = 'نام سالن را وارد کنید.';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus('submitting');
    window.setTimeout(() => setStatus('done'), 700);
  }

  if (status === 'done') {
    const national = normalizeIranMobile(mobile)!;
    return (
      <div role="status" className="flex flex-col items-start gap-3">
        <span className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-full bg-status-done-soft text-status-done">
            <Icon name="check" size={18} />
          </span>
          <span className="text-base font-bold text-heading">اطلاعات کامل است</span>
        </span>

        <p className="num text-sm text-text">
          {salon.trim()} — {faMobile(national)}
        </p>

        <p className="rounded-lg border border-border bg-surface-muted/60 p-3 text-[0.8125rem] leading-loose text-text">
          در نسخه نهایی، در این مرحله کد تأیید به شماره شما پیامک می‌شد و بعد از تأیید، پنل
          سالن ساخته می‌شد.
          <strong className="mt-1 block font-semibold text-heading">
            چون این نمونه اولیه است، هیچ کدی ارسال نشد و حسابی ساخته نشد. اطلاعات وارد‌شده
            جایی ذخیره نشده است.
          </strong>
        </p>

        <Button
          variant="secondary"
          onClick={() => {
            setStatus('idle');
            setMobile('');
            setSalon('');
          }}
        >
          ویرایش اطلاعات
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <Field
        id={`${uid}-mobile`}
        label="شماره موبایل"
        value={mobile}
        onChange={(value) => {
          setMobile(value);
          if (errors.mobile) setErrors((e) => ({ ...e, mobile: undefined }));
        }}
        error={errors.mobile}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder="۰۹۱۲۱۲۳۴۵۶۷"
      />

      <Field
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

      <Button
        type="submit"
        size="lg"
        withArrow
        loading={status === 'submitting'}
        loadingLabel="در حال بررسی…"
        className="w-full"
      >
        ادامه
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  ...rest
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  inputMode?: 'numeric' | 'text';
  autoComplete?: string;
  placeholder?: string;
}) {
  const errorId = `${id}-error`;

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
        aria-describedby={error ? errorId : undefined}
        dir="auto"
        className={cn(
          'min-h-13 rounded-lg border bg-surface px-4 text-[0.9375rem] text-heading transition-colors duration-200',
          error ? 'border-primary-action bg-primary-subtle' : 'border-border-strong',
        )}
        {...rest}
      />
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
