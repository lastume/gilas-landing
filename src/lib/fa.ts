/**
 * Persian text and number helpers.
 *
 * All formatting is done with plain string maths instead of `Intl` so that the
 * server-rendered HTML and the client hydration always agree byte-for-byte,
 * regardless of the host's ICU data.
 */

const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

/** Converts every ASCII digit in a string to its Persian equivalent. */
export function toFa(value: string | number): string {
  return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]!);
}

/** `1250000` → `«۱٬۲۵۰٬۰۰۰»` using the Persian thousands separator. */
export function faNumber(value: number): string {
  const [int = '0', frac] = Math.abs(value).toFixed(frac_digits(value)).split('.');
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
  const sign = value < 0 ? '−' : '';
  return sign + toFa(frac ? `${grouped}.${frac}` : grouped);
}

function frac_digits(value: number): number {
  return Number.isInteger(value) ? 0 : 1;
}

/** Amounts are stored in toman; salon owners read them in toman. */
export function faToman(value: number): string {
  return `${faNumber(value)} تومان`;
}

/** Compact money for tight dashboard tiles: `4820000` → `۴٬۸۲۰ هزار`. */
export function faTomanShort(value: number): string {
  if (value >= 1_000_000) return `${faNumber(Math.round(value / 100_000) / 10)} میلیون تومان`;
  if (value >= 1_000) return `${faNumber(Math.round(value / 1_000))} هزار تومان`;
  return faToman(value);
}

export function faPercent(value: number): string {
  return `٪${toFa(value)}`;
}

/** `"14:30"` → `«۱۴:۳۰»` (kept as a bare string so it stays tabular). */
export function faTime(value: string): string {
  return toFa(value);
}

/**
 * Normalises a user-typed Iranian mobile number to the canonical `09XXXXXXXXX`
 * form. Accepts Persian/Arabic digits, spaces, dashes, `+98` and `0098`.
 * Returns `null` when the input cannot be a valid Iranian mobile number.
 */
export function normalizeIranMobile(raw: string): string | null {
  const latin = raw
    .replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\d+]/g, '');

  const national = latin
    .replace(/^\+?98/, '0')
    .replace(/^0098/, '0')
    .replace(/^9(\d{9})$/, '09$1');

  return /^09\d{9}$/.test(national) ? national : null;
}

/** Splits a mobile number for display: `09121234567` → `«۰۹۱۲ ۱۲۳ ۴۵۶۷»`. */
export function faMobile(national: string): string {
  const m = /^(\d{4})(\d{3})(\d{4})$/.exec(national);
  return toFa(m ? `${m[1]} ${m[2]} ${m[3]}` : national);
}
