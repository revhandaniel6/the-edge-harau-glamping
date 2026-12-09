import { z } from "zod";

const dateString = z
  .string({ required_error: "Tanggal wajib diisi" })
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal tidak valid");

export const reservationSchema = z
  .object({
    name: z.string().trim().min(2, "Nama minimal 2 huruf").max(80, "Nama terlalu panjang"),
    phone: z
      .string()
      .trim()
      .transform((v) => v.replace(/[\s-]/g, ""))
      .pipe(z.string().regex(/^(\+62|62|0)8\d{7,12}$/, "Nomor WhatsApp tidak valid (contoh: 081234567890)")),
    email: z
      .string()
      .trim()
      .max(120)
      .optional()
      .transform((v) => (v ? v : undefined))
      .pipe(z.string().email("Format email tidak valid").optional()),
    productId: z.string().min(1, "Pilih tenda terlebih dahulu").max(40),
    checkIn: dateString,
    checkOut: dateString,
    guests: z.coerce.number({ invalid_type_error: "Jumlah tamu wajib diisi" }).int().min(1, "Minimal 1 tamu").max(60, "Maksimal 60 tamu"),
    units: z.coerce.number().int().min(1, "Minimal 1 tenda").max(17, "Maksimal 17 tenda"),
    notes: z.string().trim().max(500, "Catatan maksimal 500 karakter").optional().transform((v) => (v ? v : undefined)),
    website: z.string().max(0).optional(), // honeypot anti-bot, harus kosong
  })
  .refine((d) => d.checkOut > d.checkIn, {
    message: "Tanggal check-out harus setelah check-in",
    path: ["checkOut"],
  });

export type ReservationInput = z.infer<typeof reservationSchema>;

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Email tidak valid"),
  password: z.string().min(1, "Password wajib diisi").max(200),
});

const optionalInt = z
  .union([z.literal(""), z.coerce.number().int().min(0).max(1_000_000_000)])
  .transform((v) => (v === "" ? null : v));

const imageUrl = z
  .string()
  .trim()
  .min(1, "URL gambar wajib diisi")
  .max(500)
  .refine((v) => v.startsWith("/") || /^https:\/\//.test(v), "Gunakan path /images/... atau URL https://");

export const productSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 huruf").max(100),
  slug: z.string().trim().max(80).optional(),
  categoryId: z.string().min(1, "Pilih kategori"),
  shortDescription: z.string().trim().min(5, "Deskripsi singkat minimal 5 huruf").max(200),
  description: z.string().trim().min(10, "Deskripsi minimal 10 huruf").max(3000),
  priceWeekday: optionalInt,
  priceWeekend: optionalInt,
  priceLabel: z.string().trim().max(80).optional().transform((v) => (v ? v : null)),
  capacity: optionalInt,
  features: z.string().max(2000).optional().transform((v) =>
    (v ?? "").split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 20)
  ),
  imageUrl,
  imageAlt: z.string().trim().min(3, "Teks alt gambar wajib diisi").max(160),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  isBookable: z.boolean(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Nama kategori minimal 2 huruf").max(60),
  description: z.string().trim().max(300).optional().transform((v) => (v ? v : null)),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const gallerySchema = z.object({
  title: z.string().trim().min(2, "Judul minimal 2 huruf").max(100),
  alt: z.string().trim().min(3, "Teks alt wajib diisi").max(160),
  imageUrl,
  category: z.string().trim().min(2).max(40).default("Umum"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Format jam HH:MM");

export const hourSchema = z.object({
  dayOfWeek: z.coerce.number().int().min(0).max(6),
  openTime: time,
  closeTime: time,
  is24h: z.boolean(),
  isClosed: z.boolean(),
});

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .optional()
  .transform((v) => (v ? v : null))
  .pipe(z.string().url("URL tidak valid").nullable());

export const businessSchema = z.object({
  name: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(2).max(160),
  description: z.string().trim().min(10).max(2000),
  address: z.string().trim().min(10).max(300),
  mapsShareUrl: z.string().trim().url("URL Maps tidak valid").max(500),
  mapsListingUrl: z.string().trim().url("URL listing Maps tidak valid").max(1000),
  latitude: z.coerce.number().min(-90).max(90),
  longitude: z.coerce.number().min(-180).max(180),
  whatsapp1: z.string().trim().regex(/^(\+62|62|0)8\d{7,12}$/, "Nomor WhatsApp tidak valid"),
  whatsapp2: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? v : null))
    .pipe(z.string().regex(/^(\+62|62|0)8\d{7,12}$/, "Nomor WhatsApp 2 tidak valid").nullable()),
  instagramUrl: optionalUrl,
  tiktokUrl: optionalUrl,
  checkInTime: time,
  checkOutTime: time,
  receptionNote: z.string().trim().min(2).max(100),
  googleRating: z
    .union([z.literal(""), z.coerce.number().min(0).max(5)])
    .transform((v) => (v === "" ? null : v)),
  googleReviewCount: z
    .union([z.literal(""), z.coerce.number().int().min(0).max(10_000_000)])
    .transform((v) => (v === "" ? null : v)),
  priceDisclaimer: z.string().trim().min(5).max(200),
});

export const passwordSchema = z
  .object({
    currentPassword: z.string().min(1, "Password lama wajib diisi"),
    newPassword: z.string().min(10, "Password baru minimal 10 karakter").max(200),
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Konfirmasi password tidak sama",
    path: ["confirmPassword"],
  });

export function firstErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
