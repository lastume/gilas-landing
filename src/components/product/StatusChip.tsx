import { cn } from '@/lib/cn';
import { STATUS_LABELS, type AppointmentStatus } from '@/content/demo';

/**
 * Appointment status.
 *
 * Status is communicated three ways — colour, a distinct dot shape, and the
 * written label — so it never depends on colour perception alone.
 */
const STYLES: Record<AppointmentStatus, { chip: string; dot: string }> = {
  pending: {
    chip: 'bg-status-pending-soft text-status-pending border-status-pending/25',
    // Hollow dot = not yet acted on.
    dot: 'border-2 border-current bg-transparent rounded-full',
  },
  confirmed: {
    chip: 'bg-primary-soft text-primary-action border-primary-border',
    dot: 'bg-current rounded-full',
  },
  done: {
    chip: 'bg-status-done-soft text-status-done border-status-done/25',
    // Square = closed/settled.
    dot: 'bg-current rounded-[2px]',
  },
  cancelled: {
    chip: 'bg-status-cancelled-soft text-status-cancelled border-status-cancelled/25',
    // Bar = struck through.
    dot: 'bg-current rounded-full h-[3px] w-2.5',
  },
  absent: {
    chip: 'bg-status-absent-soft text-status-absent border-status-absent/25',
    // Diamond = exception.
    dot: 'bg-current rounded-[1px] rotate-45',
  },
};

export function StatusChip({
  status,
  className,
}: {
  status: AppointmentStatus;
  className?: string;
}) {
  const style = STYLES[status];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[0.6875rem] font-medium',
        style.chip,
        className,
      )}
    >
      <span aria-hidden="true" className={cn('block size-2 shrink-0', style.dot)} />
      {STATUS_LABELS[status]}
    </span>
  );
}
