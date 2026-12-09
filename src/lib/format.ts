import { TIMEZONE } from "./site";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(value: number) {
  return rupiahFormatter.format(value);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Tanggal "YYYY-MM-DD" untuk saat ini (atau `date`) di zona waktu WIB. */
export function jakartaDateString(date: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Bulan "YYYY-MM" di WIB. */
export function jakartaMonthString(date: Date = new Date()) {
  return jakartaDateString(date).slice(0, 7);
}

/** Ubah "YYYY-MM-DD" menjadi Date UTC tengah malam (cocok untuk kolom @db.Date). */
export function parseDateOnly(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function formatDateID(date: Date | string, withWeekday = true) {
  const d = typeof date === "string" ? parseDateOnly(date) : date;
  return new Intl.DateTimeFormat("id-ID", {
    timeZone: "UTC",
    weekday: withWeekday ? "long" : undefined,
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatDateTimeWIB(date: Date) {
  return (
    new Intl.DateTimeFormat("id-ID", {
      timeZone: TIMEZONE,
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date) + " WIB"
  );
}

/** Nomor lokal (08xx) menjadi format internasional tanpa + (628xx) untuk wa.me */
export function toWaNumber(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("62")) return digits;
  if (digits.startsWith("0")) return "62" + digits.slice(1);
  return digits;
}

/** 081220002301 -> 0812-2000-2301 */
export function formatPhoneID(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = "0" + digits.slice(2);
  return digits.replace(/^(\d{4})(\d{4})(\d+)$/, "$1-$2-$3");
}

export function waLink(phone: string, message?: string) {
  const base = `https://wa.me/${toWaNumber(phone)}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** https://www.instagram.com/theedgeharau/ -> @theedgeharau */
export function handleFromUrl(url: string) {
  try {
    const path = new URL(url).pathname.split("/").filter(Boolean)[0] ?? "";
    return path ? "@" + path.replace(/^@/, "") : url;
  } catch {
    return url;
  }
}
