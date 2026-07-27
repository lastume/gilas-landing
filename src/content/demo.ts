/**
 * Sample data for the on-page product demonstrations.
 *
 * IMPORTANT: every salon, person, price and figure below is invented for the
 * landing page. Each preview that renders this data carries a visible
 * «داده‌های نمونه» badge so it is never mistaken for a real business.
 */

import type { AccentName } from '@/lib/accents';

export const SAMPLE_SALON = {
  name: 'سالن زیبایی نیلا',
  slug: 'nila',
  handle: 'gilas.app/nila',
  hours: '۱۰:۰۰ تا ۲۰:۰۰',
} as const;

export type Staff = {
  id: string;
  name: string;
  role: string;
  /** Commission share of each completed service, in percent. */
  commission: number;
  /**
   * Which member of the shared accent family identifies this person.
   *
   * A name rather than a raw hex: the UI needs the matching `soft` tint and
   * `border` as well as the foreground (tinted calendar blocks, filter chips,
   * table row bands), and those are only guaranteed to hit their contrast
   * ratios when they come from the family as a set. Resolve with
   * `ACCENTS[staff.accent]`.
   */
  accent: AccentName;
};

/* Staff colours are drawn from the shared accent family so the calendar's
   per-person bars match the rest of the page rather than inventing new hues.

   Rose / plum / amber specifically. In the week calendar the colour of the bar
   is the *only* thing identifying whose appointment a block is, so this set has
   to survive colour-vision deficiency on its own — it is the one place on the
   page where hue is not backed up by a label. Rose+plum+amber clears every
   check in the palette validator (worst adjacent pair ΔE 10.3 protan / 19.0
   normal). The previous teal in this slot sat at ΔE 4.9 against plum under
   deuteranopia, which is indistinguishable. Teal is still used everywhere else
   on the page, where it is always paired with a label. */
export const STAFF: readonly Staff[] = [
  { id: 'marzieh', name: 'مرضیه رستمی', role: 'رنگ و کراتین', commission: 45, accent: 'rose' },
  { id: 'sahar', name: 'سحر کیانی', role: 'کوتاهی و براشینگ', commission: 40, accent: 'plum' },
  { id: 'elham', name: 'الهام نوری', role: 'مژه و ناخن', commission: 50, accent: 'amber' },
];

export type Service = {
  id: string;
  name: string;
  /** Price in toman. */
  price: number;
  /** Duration in minutes. */
  duration: number;
  staffIds: readonly string[];
};

export const SERVICES: readonly Service[] = [
  { id: 'cut', name: 'کوتاهی و براشینگ', price: 480_000, duration: 60, staffIds: ['sahar', 'marzieh'] },
  { id: 'color', name: 'رنگ و مش', price: 2_400_000, duration: 180, staffIds: ['marzieh'] },
  { id: 'keratin', name: 'کراتین مو', price: 3_800_000, duration: 210, staffIds: ['marzieh'] },
  { id: 'lash', name: 'لیفت و لمینت مژه', price: 890_000, duration: 90, staffIds: ['elham'] },
  { id: 'nail', name: 'کاشت ناخن', price: 1_250_000, duration: 120, staffIds: ['elham'] },
  { id: 'face', name: 'اصلاح و بند صورت', price: 320_000, duration: 30, staffIds: ['sahar', 'elham'] },
];

export type AppointmentStatus = 'pending' | 'confirmed' | 'done' | 'cancelled' | 'absent';

export const STATUS_LABELS: Record<AppointmentStatus, string> = {
  pending: 'ثبت‌شده',
  confirmed: 'تأییدشده',
  done: 'انجام‌شده',
  cancelled: 'لغوشده',
  absent: 'عدم حضور',
};

export type Appointment = {
  id: string;
  customer: string;
  serviceId: string;
  staffId: string;
  /** 0 = شنبه … 5 = پنجشنبه */
  day: number;
  start: string;
  status: AppointmentStatus;
};

/** Weekday labels for the calendar header. The Iranian week starts on شنبه. */
export const WEEK_DAYS = [
  { short: 'شنبه', date: '۱۲ مرداد' },
  { short: 'یک‌شنبه', date: '۱۳ مرداد' },
  { short: 'دوشنبه', date: '۱۴ مرداد' },
  { short: 'سه‌شنبه', date: '۱۵ مرداد' },
  { short: 'چهارشنبه', date: '۱۶ مرداد' },
  { short: 'پنجشنبه', date: '۱۷ مرداد' },
] as const;

/** The calendar grid renders 10:00 → 20:00 in one-hour rows. */
export const CALENDAR_START_HOUR = 10;
export const CALENDAR_END_HOUR = 20;

export const WEEK_APPOINTMENTS: readonly Appointment[] = [
  { id: 'a1', customer: 'نگار مرادی', serviceId: 'color', staffId: 'marzieh', day: 0, start: '10:00', status: 'done' },
  { id: 'a2', customer: 'سمیرا فتحی', serviceId: 'cut', staffId: 'sahar', day: 0, start: '11:00', status: 'done' },
  { id: 'a3', customer: 'رها امینی', serviceId: 'lash', staffId: 'elham', day: 0, start: '14:00', status: 'done' },
  { id: 'a4', customer: 'مینا شریفی', serviceId: 'keratin', staffId: 'marzieh', day: 1, start: '13:00', status: 'confirmed' },
  { id: 'a5', customer: 'الناز قاسمی', serviceId: 'face', staffId: 'sahar', day: 1, start: '11:00', status: 'done' },
  { id: 'a6', customer: 'پریسا داوودی', serviceId: 'nail', staffId: 'elham', day: 1, start: '16:00', status: 'confirmed' },
  { id: 'a7', customer: 'شیوا بهرامی', serviceId: 'cut', staffId: 'sahar', day: 2, start: '10:00', status: 'confirmed' },
  { id: 'a8', customer: 'یاسمن رادفر', serviceId: 'color', staffId: 'marzieh', day: 2, start: '15:00', status: 'pending' },
  { id: 'a9', customer: 'مریم توکلی', serviceId: 'lash', staffId: 'elham', day: 2, start: '12:00', status: 'cancelled' },
  { id: 'a10', customer: 'هلیا کریمی', serviceId: 'nail', staffId: 'elham', day: 3, start: '10:00', status: 'confirmed' },
  { id: 'a11', customer: 'سارا اکبری', serviceId: 'cut', staffId: 'sahar', day: 3, start: '17:00', status: 'pending' },
  { id: 'a12', customer: 'ندا وفایی', serviceId: 'keratin', staffId: 'marzieh', day: 4, start: '11:00', status: 'pending' },
  { id: 'a13', customer: 'آیدا نجفی', serviceId: 'face', staffId: 'elham', day: 4, start: '15:00', status: 'absent' },
  { id: 'a14', customer: 'بهار سلطانی', serviceId: 'cut', staffId: 'sahar', day: 4, start: '13:00', status: 'confirmed' },
  { id: 'a15', customer: 'رویا اسدی', serviceId: 'color', staffId: 'marzieh', day: 5, start: '10:00', status: 'pending' },
  { id: 'a16', customer: 'ترمه یزدانی', serviceId: 'nail', staffId: 'elham', day: 5, start: '13:00', status: 'pending' },
];

/** Today's summary tiles in the hero mockup (Feature 10.1). */
export const TODAY_SUMMARY = {
  revenue: 8_420_000,
  appointments: 11,
  newCustomers: 3,
  unpaid: 1_640_000,
} as const;

/**
 * Revenue split by payment method (Feature 9.2).
 *
 * Payment methods are a categorical series, so each gets its own hue from the
 * accent family rather than three tints of one colour — distinct hues are what
 * make a breakdown readable at a glance. Each row is also labelled with its
 * amount and percentage, so the chart never depends on colour alone.
 *
 * Rose → plum → green, in that order. The order is part of the choice: this set
 * passes every check in the palette validator, while the previous
 * rose/green/teal put green next to teal at ΔE 9.1 for normal vision and 1.5
 * under tritanopia — two bars that were meant to be different colours and
 * weren't. Hues are assigned per row and never re-assigned by rank, so the
 * colours stay attached to the payment method.
 */
export const PAYMENT_SPLIT = [
  { id: 'card', label: 'کارت‌خوان', amount: 21_600_000, color: '#c82c59' },
  { id: 'cash', label: 'نقدی', amount: 9_450_000, color: '#6f4a93' },
  { id: 'online', label: 'آنلاین', amount: 6_200_000, color: '#1c7a52' },
] as const;

/**
 * Six-day revenue trend for the charts (Feature 10.2).
 *
 * `initial` is an explicit single-letter label rather than a substring of `day`:
 * Persian words cannot be safely truncated by character index (ZWNJ and
 * contextual forms make `"یک‌شنبه".slice(0, 3)` render as a broken fragment).
 */
export const REVENUE_TREND = [
  { day: 'شنبه', initial: 'ش', amount: 5_900_000 },
  { day: 'یک‌شنبه', initial: 'ی', amount: 7_100_000 },
  { day: 'دوشنبه', initial: 'د', amount: 4_800_000 },
  { day: 'سه‌شنبه', initial: 'س', amount: 8_420_000 },
  { day: 'چهارشنبه', initial: 'چ', amount: 6_300_000 },
  { day: 'پنجشنبه', initial: 'پ', amount: 4_730_000 },
] as const;

export const EXPENSES_TOTAL = 4_180_000;

/** Staff statement rows for the payouts tab (Feature 8.6). */
export const STAFF_PAYOUTS = [
  { staffId: 'marzieh', services: 18, revenue: 19_400_000 },
  { staffId: 'sahar', services: 24, revenue: 9_360_000 },
  { staffId: 'elham', services: 15, revenue: 8_490_000 },
] as const;

/**
 * The SMS templates shown in the notifications card (Epic 6).
 *
 * Each message type carries an accent that matches what it *does*: green for
 * the confirmation (something completed), amber for the reminder (something
 * upcoming), rose for the manager's own alert. The kind is written out beside
 * the tile, so the hue is reinforcement rather than the message itself.
 */
export const SMS_SAMPLES = [
  {
    id: 'confirm',
    kind: 'تأیید نوبت',
    to: 'مشتری',
    accent: 'green',
    body: 'سالن زیبایی نیلا | نوبت شما برای «رنگ و مش» روز یک‌شنبه ۱۳ مرداد ساعت ۱۳:۰۰ ثبت شد.',
  },
  {
    id: 'reminder',
    kind: 'یادآوری',
    to: 'مشتری',
    accent: 'amber',
    body: 'یادآوری: فردا ساعت ۱۳:۰۰ نوبت «رنگ و مش» در سالن زیبایی نیلا دارید.',
  },
  {
    id: 'new',
    kind: 'نوبت جدید',
    to: 'مدیر سالن',
    accent: 'rose',
    body: 'نوبت جدید: مینا شریفی — کراتین مو — یک‌شنبه ۱۳ مرداد ۱۳:۰۰ — مرضیه رستمی.',
  },
] as const satisfies readonly {
  id: string;
  kind: string;
  to: string;
  accent: AccentName;
  body: string;
}[];

/** Booking widget: the days a customer can pick in the demo. */
export const BOOKING_DAYS = [
  { id: 'd1', weekday: 'شنبه', date: '۱۲ مرداد', full: false },
  { id: 'd2', weekday: 'یک‌شنبه', date: '۱۳ مرداد', full: false },
  { id: 'd3', weekday: 'دوشنبه', date: '۱۴ مرداد', full: true },
  { id: 'd4', weekday: 'سه‌شنبه', date: '۱۵ مرداد', full: false },
  { id: 'd5', weekday: 'چهارشنبه', date: '۱۶ مرداد', full: false },
  { id: 'd6', weekday: 'پنجشنبه', date: '۱۷ مرداد', full: false },
] as const;

/**
 * Free slots per (day, staff). Deliberately sparse and uneven, because that is
 * what a real salon calendar looks like once working hours, leave and existing
 * bookings are taken out.
 */
export const BOOKING_SLOTS: Record<string, readonly string[]> = {
  'd1|marzieh': ['10:00', '13:30', '17:00'],
  'd1|sahar': ['10:30', '11:30', '15:00', '18:30'],
  'd1|elham': ['12:00', '16:00'],
  'd2|marzieh': ['16:30'],
  'd2|sahar': ['10:00', '12:30', '14:00', '17:30'],
  'd2|elham': ['10:30', '13:00', '18:00'],
  'd3|marzieh': [],
  'd3|sahar': [],
  'd3|elham': [],
  'd4|marzieh': ['11:00', '15:30'],
  'd4|sahar': ['10:00', '13:00', '16:00', '19:00'],
  'd4|elham': ['11:30', '14:30'],
  'd5|marzieh': ['10:00', '14:00'],
  'd5|sahar': ['12:00', '15:00', '18:00'],
  'd5|elham': ['10:30', '13:30', '16:30'],
  'd6|marzieh': ['13:00'],
  'd6|sahar': ['11:00', '14:30', '17:00'],
  'd6|elham': ['12:30'],
};

export function serviceById(id: string): Service | undefined {
  return SERVICES.find((s) => s.id === id);
}

export function staffById(id: string): Staff | undefined {
  return STAFF.find((s) => s.id === id);
}
