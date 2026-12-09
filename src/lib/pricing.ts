// Perhitungan harga — dipakai di browser (estimasi langsung) dan di server (nilai final).

export type PriceInput = {
  priceWeekday: number | null;
  priceWeekend: number | null;
};

export type NightBreakdown = {
  nights: number;
  weekdayNights: number;
  weekendNights: number;
  total: number;
};

const DAY_MS = 24 * 60 * 60 * 1000;

function toUtc(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return NaN;
  return Date.UTC(y, m - 1, d);
}

/** Malam Jumat & malam Sabtu (menginap Jumat→Sabtu dan Sabtu→Minggu) dihitung tarif weekend. */
export function isWeekendNight(utcMs: number) {
  const day = new Date(utcMs).getUTCDay();
  return day === 5 || day === 6;
}

export function countNights(checkIn: string, checkOut: string) {
  const a = toUtc(checkIn);
  const b = toUtc(checkOut);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.round((b - a) / DAY_MS);
}

export function calculateStay(
  product: PriceInput,
  checkIn: string,
  checkOut: string,
  units = 1
): NightBreakdown {
  const nights = countNights(checkIn, checkOut);
  if (nights <= 0) return { nights: 0, weekdayNights: 0, weekendNights: 0, total: 0 };

  const weekday = product.priceWeekday ?? product.priceWeekend ?? 0;
  const weekend = product.priceWeekend ?? product.priceWeekday ?? 0;
  const start = toUtc(checkIn);

  let weekdayNights = 0;
  let weekendNights = 0;
  for (let i = 0; i < nights; i++) {
    if (isWeekendNight(start + i * DAY_MS)) weekendNights++;
    else weekdayNights++;
  }
  const total = (weekdayNights * weekday + weekendNights * weekend) * Math.max(1, units);
  return { nights, weekdayNights, weekendNights, total };
}
