import { DAY_NAMES, TIMEZONE } from "./site";

export type HourRow = {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  is24h: boolean;
  isClosed: boolean;
};

export type OpenStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
  nowLabel: string;
};

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Hari (0-6) dan menit sejak tengah malam, menurut WIB. */
export function jakartaNow(date: Date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const hour = Number(get("hour")) % 24;
  const minute = Number(get("minute"));
  return {
    day: weekdayMap[get("weekday")] ?? 0,
    minutes: hour * 60 + minute,
    label: `${String(hour).padStart(2, "0")}.${String(minute).padStart(2, "0")} WIB`,
  };
}

export function describeHour(row: HourRow | undefined) {
  if (!row) return "Tidak ada data";
  if (row.isClosed) return "Tutup";
  if (row.is24h) return "Buka 24 jam";
  return `${row.openTime.replace(":", ".")} – ${row.closeTime.replace(":", ".")} WIB`;
}

function isOpenOnRow(row: HourRow | undefined, minutes: number) {
  if (!row || row.isClosed) return false;
  if (row.is24h) return true;
  const open = toMinutes(row.openTime);
  const close = toMinutes(row.closeTime);
  if (close > open) return minutes >= open && minutes < close;
  // jam lewat tengah malam, mis. 18.00 – 02.00
  return minutes >= open;
}

function isOpenFromYesterday(row: HourRow | undefined, minutes: number) {
  if (!row || row.isClosed || row.is24h) return false;
  const open = toMinutes(row.openTime);
  const close = toMinutes(row.closeTime);
  return close <= open && minutes < close;
}

export function getOpenStatus(hours: HourRow[], date: Date = new Date()): OpenStatus {
  const now = jakartaNow(date);
  const today = hours.find((h) => h.dayOfWeek === now.day);
  const yesterday = hours.find((h) => h.dayOfWeek === (now.day + 6) % 7);
  const isOpen = isOpenOnRow(today, now.minutes) || isOpenFromYesterday(yesterday, now.minutes);

  let detail = `Hari ini (${DAY_NAMES[now.day]}): ${describeHour(today)}`;
  if (!isOpen && today && !today.isClosed && !today.is24h && now.minutes < toMinutes(today.openTime)) {
    detail = `Buka lagi hari ini pukul ${today.openTime.replace(":", ".")} WIB`;
  }

  return {
    isOpen,
    label: isOpen ? "Sedang buka" : "Sedang tutup",
    detail,
    nowLabel: now.label,
  };
}
