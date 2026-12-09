"use server";

import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { calculateStay } from "@/lib/pricing";
import { firstErrors, reservationSchema } from "@/lib/validation";
import { formatDateID, formatRupiah, jakartaDateString, parseDateOnly, waLink } from "@/lib/format";
import { getBusinessInfo } from "@/lib/data";

export type ReservationState =
  | { ok: false; errors: Record<string, string>; message?: string }
  | {
      ok: true;
      summary: {
        code: string;
        name: string;
        productName: string;
        checkIn: string;
        checkOut: string;
        nights: number;
        weekdayNights: number;
        weekendNights: number;
        guests: number;
        units: number;
        total: number;
        totalText: string;
        isEstimateOnly: boolean;
      };
      waUrl: string;
    };

function makeCode() {
  const date = jakartaDateString().replace(/-/g, "").slice(2);
  const rand = randomBytes(3).toString("hex").toUpperCase();
  return `EH-${date}-${rand}`;
}

export async function createReservation(_prev: ReservationState | null, formData: FormData): Promise<ReservationState> {
  const raw = Object.fromEntries(
    ["name", "phone", "email", "productId", "checkIn", "checkOut", "guests", "units", "notes", "website"].map((k) => [
      k,
      typeof formData.get(k) === "string" ? (formData.get(k) as string) : undefined,
    ])
  );

  const parsed = reservationSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: firstErrors(parsed.error), message: "Periksa kembali data yang ditandai." };
  }
  const data = parsed.data;

  // check-in tidak boleh sebelum hari ini (WIB) dan maksimal 1 tahun ke depan
  const today = jakartaDateString();
  if (data.checkIn < today) {
    return { ok: false, errors: { checkIn: "Tanggal check-in tidak boleh sebelum hari ini" } };
  }
  const maxDate = jakartaDateString(new Date(Date.now() + 366 * 24 * 60 * 60 * 1000));
  if (data.checkIn > maxDate) {
    return { ok: false, errors: { checkIn: "Reservasi maksimal 1 tahun ke depan" } };
  }

  // rate limit: maksimal 5 reservasi per 10 menit per pengunjung
  const key = await getClientKey("reservasi");
  const allowed = await checkRateLimit(key, 5, 600);
  if (!allowed) {
    return {
      ok: false,
      errors: {},
      message: "Terlalu banyak percobaan. Silakan tunggu beberapa menit, atau hubungi kami langsung via WhatsApp.",
    };
  }

  const product = await prisma.product.findFirst({
    where: { id: data.productId, isActive: true, isBookable: true },
  });
  if (!product) return { ok: false, errors: { productId: "Tenda tidak ditemukan" } };

  const stay = calculateStay(product, data.checkIn, data.checkOut, data.units);
  if (stay.nights > 30) return { ok: false, errors: { checkOut: "Maksimal 30 malam per reservasi" } };

  if (product.capacity && data.guests > product.capacity * data.units) {
    return {
      ok: false,
      errors: { guests: `Kapasitas ${product.name} maks. ${product.capacity} orang per tenda. Tambah jumlah tenda atau kurangi tamu.` },
    };
  }

  let code = makeCode();
  for (let i = 0; i < 3; i++) {
    const exists = await prisma.order.findUnique({ where: { code } });
    if (!exists) break;
    code = makeCode();
  }

  await prisma.order.create({
    data: {
      code,
      name: data.name,
      phone: data.phone,
      email: data.email ?? null,
      productId: product.id,
      checkIn: parseDateOnly(data.checkIn),
      checkOut: parseDateOnly(data.checkOut),
      nights: stay.nights,
      guests: data.guests,
      units: data.units,
      estimatedTotal: stay.total,
      notes: data.notes ?? null,
    },
  });

  const info = await getBusinessInfo();
  const isEstimateOnly = !!product.priceLabel;
  const totalText = formatRupiah(stay.total) + (isEstimateOnly ? " (perkiraan)" : "");

  const message = [
    `Halo ${info.name}, saya ingin konfirmasi reservasi:`,
    ``,
    `Kode: ${code}`,
    `Nama: ${data.name}`,
    `Tenda: ${product.name} x ${data.units}`,
    `Check-in: ${formatDateID(data.checkIn)}`,
    `Check-out: ${formatDateID(data.checkOut)}`,
    `Lama: ${stay.nights} malam`,
    `Jumlah tamu: ${data.guests} orang`,
    `Estimasi total: ${totalText}`,
    data.notes ? `Catatan: ${data.notes}` : null,
    ``,
    `Mohon info ketersediaan dan cara pembayarannya. Terima kasih.`,
  ]
    .filter((l) => l !== null)
    .join("\n");

  return {
    ok: true,
    summary: {
      code,
      name: data.name,
      productName: product.name,
      checkIn: formatDateID(data.checkIn),
      checkOut: formatDateID(data.checkOut),
      nights: stay.nights,
      weekdayNights: stay.weekdayNights,
      weekendNights: stay.weekendNights,
      guests: data.guests,
      units: data.units,
      total: stay.total,
      totalText,
      isEstimateOnly,
    },
    waUrl: waLink(info.whatsapp1, message),
  };
}
