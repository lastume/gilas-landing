import type { IconName } from "@/components/ui/Icon";

/**
 * The five stages an appointment passes through, taken from the module
 * dependency chain in the backlog (§8): booking → notification → service →
 * payment → commission/report.
 *
 * Shared by the WebGL scene, its non-WebGL fallback and the DOM controls, so all
 * three always describe exactly the same thing.
 */
export type LifecycleStage = {
  id: string;
  index: number;
  title: string;
  short: string;
  body: string;
  icon: IconName;
  /**
   * Face colour of the 3D card and the stage's identity colour throughout the
   * section. Taken from the shared accent family in `lib/accents.ts`.
   */
  color: string;
  /**
   * The accent's soft tint, used as a background behind `color` as text.
   * Verified at 4.58–5.98:1 — mixing the accent into a surface at a low
   * percentage instead lands at 4.07–4.39:1, which fails AA.
   */
  soft: string;
};

export const LIFECYCLE_STAGES: readonly LifecycleStage[] = [
  {
    id: "book",
    index: 1,
    title: "مشتری نوبت می‌گیرد",
    short: "رزرو آنلاین",
    body: "مشتری لینک سالن را باز می‌کند، خدمت و نوبت را انتخاب می‌کند و با نام و شماره تماس نوبتش را ثبت می‌کند.",
    icon: "link",
    color: "#C82C59",
    soft: "#fceaef",
  },
  {
    id: "notify",
    index: 2,
    title: "پیامک‌ها می‌روند",
    short: "تأیید و اطلاع",
    body: "برای مشتری پیامک تأیید با نام سالن، خدمت، تاریخ و ساعت فرستاده می‌شود و برای شما پیامک «نوبت جدید». وضعیت ارسال هر پیامک هم ثبت می‌شود.",
    icon: "message",
    color: "#8F5D0D",
    soft: "#fbf1e1",
  },
  {
    id: "serve",
    index: 3,
    title: "نوبت در تقویم می‌نشیند",
    short: "تقویم و خدمت",
    body: "نوبت بلافاصله در تقویم پرسنل ظاهر می‌شود و جای آن ساعت برای بقیه بسته می‌شود. پیش از نوبت هم پیامک یادآوری می‌رود تا مشتری فراموش نکند.",
    icon: "calendar",
    color: "#6F4A93",
    soft: "#f3eef8",
  },
  {
    id: "pay",
    index: 4,
    title: "پرداخت ثبت می‌شود",
    short: "پرداخت",
    body: "مبلغ و روش پرداخت — نقدی، کارت‌خوان یا آنلاین — ثبت می‌شود. اگر مشتری همه را نپردازد، مانده بدهی در پرونده‌اش می‌ماند و می‌توانید قسطی ثبت کنید.",
    icon: "money",
    color: "#1B7183",
    soft: "#e7f3f5",
  },
  {
    id: "report",
    index: 5,
    title: "سهم‌ها و گزارش حساب می‌شود",
    short: "کمیسیون و گزارش",
    body: "به‌محض اینکه نوبت «انجام‌شده» شد، سهم پرسنل و سهم سالن خودکار محاسبه می‌شود و در گزارش درآمد، صورت‌حساب پرسنل و گزارش مالی سالن می‌نشیند.",
    icon: "chart",
    color: "#1C7A52",
    soft: "#e8f3ee",
  },
];
