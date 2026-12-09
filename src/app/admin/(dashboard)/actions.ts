"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { OrderStatus } from "@prisma/client";
import { requireAdmin } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/format";
import {
  businessSchema,
  categorySchema,
  firstErrors,
  gallerySchema,
  hourSchema,
  passwordSchema,
  productSchema,
} from "@/lib/validation";

export type FormState = { ok?: boolean; message?: string; errors?: Record<string, string> } | null;

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" ? v : "";
};
const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";

function refreshPublic() {
  revalidatePath("/", "layout");
}

async function uniqueSlug(base: string, model: "product" | "category", excludeId?: string) {
  const root = slugify(base) || "item";
  let slug = root;
  for (let i = 2; i < 50; i++) {
    const found =
      model === "product"
        ? await prisma.product.findUnique({ where: { slug } })
        : await prisma.category.findUnique({ where: { slug } });
    if (!found || found.id === excludeId) return slug;
    slug = `${root}-${i}`;
  }
  return `${root}-${Date.now()}`;
}

/* ===================== PESANAN ===================== */

export async function updateOrderStatus(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  const status = str(formData, "status");
  if (!id || !(Object.values(OrderStatus) as string[]).includes(status)) return;
  await prisma.order.update({ where: { id }, data: { status: status as OrderStatus } });
  revalidatePath("/admin/pesanan");
  revalidatePath("/admin");
}

/* ===================== PRODUK ===================== */

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(formData, "id") || undefined;
  const parsed = productSchema.safeParse({
    name: str(formData, "name"),
    slug: str(formData, "slug"),
    categoryId: str(formData, "categoryId"),
    shortDescription: str(formData, "shortDescription"),
    description: str(formData, "description"),
    priceWeekday: str(formData, "priceWeekday"),
    priceWeekend: str(formData, "priceWeekend"),
    priceLabel: str(formData, "priceLabel"),
    capacity: str(formData, "capacity"),
    features: str(formData, "features"),
    imageUrl: str(formData, "imageUrl"),
    imageAlt: str(formData, "imageAlt"),
    sortOrder: str(formData, "sortOrder") || "0",
    isFeatured: bool(formData, "isFeatured"),
    isActive: bool(formData, "isActive"),
    isBookable: bool(formData, "isBookable"),
  });
  if (!parsed.success) return { errors: firstErrors(parsed.error), message: "Periksa kembali isian." };

  const { slug: slugInput, ...data } = parsed.data;
  const category = await prisma.category.findUnique({ where: { id: data.categoryId } });
  if (!category) return { errors: { categoryId: "Kategori tidak ditemukan" } };

  const slug = await uniqueSlug(slugInput || data.name, "product", id);

  if (id) {
    await prisma.product.update({ where: { id }, data: { ...data, slug } });
  } else {
    await prisma.product.create({ data: { ...data, slug } });
  }
  refreshPublic();
  redirect("/admin/produk?saved=1");
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  if (!id) return;
  const used = await prisma.order.count({ where: { productId: id } });
  if (used > 0) {
    // produk yang sudah punya pesanan tidak dihapus, cukup dinonaktifkan
    await prisma.product.update({ where: { id }, data: { isActive: false, isFeatured: false, isBookable: false } });
  } else {
    await prisma.product.delete({ where: { id } });
  }
  refreshPublic();
  redirect(`/admin/produk?${used > 0 ? "deactivated" : "deleted"}=1`);
}

/* ===================== KATEGORI ===================== */

export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(formData, "id") || undefined;
  const parsed = categorySchema.safeParse({
    name: str(formData, "name"),
    description: str(formData, "description"),
    sortOrder: str(formData, "sortOrder") || "0",
  });
  if (!parsed.success) return { errors: firstErrors(parsed.error), message: "Periksa kembali isian." };
  const slug = await uniqueSlug(parsed.data.name, "category", id);
  if (id) await prisma.category.update({ where: { id }, data: { ...parsed.data, slug } });
  else await prisma.category.create({ data: { ...parsed.data, slug } });
  refreshPublic();
  return { ok: true, message: id ? "Kategori diperbarui." : "Kategori ditambahkan." };
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  if (!id) return;
  const count = await prisma.product.count({ where: { categoryId: id } });
  if (count > 0) redirect("/admin/kategori?error=dipakai");
  await prisma.category.delete({ where: { id } });
  refreshPublic();
  redirect("/admin/kategori");
}

/* ===================== GALERI ===================== */

export async function saveGallery(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const id = str(formData, "id") || undefined;
  const parsed = gallerySchema.safeParse({
    title: str(formData, "title"),
    alt: str(formData, "alt"),
    imageUrl: str(formData, "imageUrl"),
    category: str(formData, "category") || "Umum",
    sortOrder: str(formData, "sortOrder") || "0",
  });
  if (!parsed.success) return { errors: firstErrors(parsed.error), message: "Periksa kembali isian." };
  if (id) await prisma.galleryImage.update({ where: { id }, data: parsed.data });
  else await prisma.galleryImage.create({ data: parsed.data });
  refreshPublic();
  return { ok: true, message: id ? "Foto diperbarui." : "Foto ditambahkan." };
}

export async function deleteGallery(formData: FormData) {
  await requireAdmin();
  const id = str(formData, "id");
  if (!id) return;
  await prisma.galleryImage.delete({ where: { id } }).catch(() => null);
  refreshPublic();
  revalidatePath("/admin/galeri");
}

/* ===================== JAM BUKA ===================== */

export async function saveHours(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const rows = [];
  for (let d = 0; d < 7; d++) {
    const parsed = hourSchema.safeParse({
      dayOfWeek: d,
      openTime: str(formData, `open-${d}`) || "00:00",
      closeTime: str(formData, `close-${d}`) || "23:59",
      is24h: bool(formData, `is24h-${d}`),
      isClosed: bool(formData, `closed-${d}`),
    });
    if (!parsed.success) return { message: `Jam untuk hari ke-${d} tidak valid (format HH:MM).` };
    rows.push(parsed.data);
  }
  await prisma.$transaction(
    rows.map((r) =>
      prisma.openingHour.upsert({ where: { dayOfWeek: r.dayOfWeek }, update: r, create: r })
    )
  );
  refreshPublic();
  return { ok: true, message: "Jam buka disimpan." };
}

/* ===================== INFO USAHA ===================== */

export async function saveBusiness(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const keys = [
    "name", "tagline", "description", "address", "mapsShareUrl", "mapsListingUrl", "latitude", "longitude",
    "whatsapp1", "whatsapp2", "instagramUrl", "tiktokUrl", "checkInTime", "checkOutTime", "receptionNote",
    "googleRating", "googleReviewCount", "priceDisclaimer",
  ];
  const parsed = businessSchema.safeParse(Object.fromEntries(keys.map((k) => [k, str(formData, k)])));
  if (!parsed.success) return { errors: firstErrors(parsed.error), message: "Periksa kembali isian." };
  const data = { ...parsed.data, googleRating: parsed.data.googleRating ?? null, googleReviewCount: parsed.data.googleReviewCount ?? null };
  await prisma.businessInfo.upsert({ where: { id: 1 }, update: data, create: { id: 1, ...data } });
  refreshPublic();
  return { ok: true, message: "Info usaha disimpan." };
}

/* ===================== AKUN ===================== */

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const parsed = passwordSchema.safeParse({
    currentPassword: str(formData, "currentPassword"),
    newPassword: str(formData, "newPassword"),
    confirmPassword: str(formData, "confirmPassword"),
  });
  if (!parsed.success) return { errors: firstErrors(parsed.error) };
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return { message: "Akun tidak ditemukan." };
  const ok = await bcrypt.compare(parsed.data.currentPassword, user.passwordHash);
  if (!ok) return { errors: { currentPassword: "Password lama salah" } };
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(parsed.data.newPassword, 12) },
  });
  return { ok: true, message: "Password berhasil diganti." };
}
