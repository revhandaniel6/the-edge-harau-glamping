/* eslint-disable no-console */
// Mengisi database dengan data awal The Edge Harau Glamping.
// Jalankan: npm run db:seed   (aman dijalankan ulang — data di-upsert berdasarkan slug)
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  DEFAULT_BUSINESS,
  DEFAULT_CATEGORIES,
  DEFAULT_GALLERY,
  DEFAULT_HOURS,
  DEFAULT_PRODUCTS,
} from "../src/lib/defaults";

const prisma = new PrismaClient();

async function main() {
  // 1. Info usaha (selalu 1 baris, id = 1)
  await prisma.businessInfo.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1, ...DEFAULT_BUSINESS },
  });
  console.log("✓ Info usaha");

  // 2. Jam buka (resepsionis 24 jam)
  for (const h of DEFAULT_HOURS) {
    await prisma.openingHour.upsert({ where: { dayOfWeek: h.dayOfWeek }, update: {}, create: h });
  }
  console.log("✓ Jam buka");

  // 3. Kategori
  const categoryIds: Record<string, string> = {};
  for (const c of DEFAULT_CATEGORIES) {
    const row = await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
    categoryIds[c.slug] = row.id;
  }
  console.log("✓ Kategori");

  // 4. Produk
  for (const p of DEFAULT_PRODUCTS) {
    const { category, ...data } = p;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...data, categoryId: categoryIds[category] },
    });
  }
  console.log("✓ Produk");

  // 5. Galeri (hanya diisi jika masih kosong)
  if ((await prisma.galleryImage.count()) === 0) {
    await prisma.galleryImage.createMany({ data: DEFAULT_GALLERY });
  }
  console.log("✓ Galeri");

  // 6. Akun admin dari .env
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn("! ADMIN_EMAIL / ADMIN_PASSWORD belum diisi di .env — akun admin tidak dibuat.");
  } else if (password.length < 10) {
    console.warn("! ADMIN_PASSWORD minimal 10 karakter — akun admin tidak dibuat.");
  } else {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      console.log(`✓ Admin ${email} sudah ada (password tidak diubah)`);
    } else {
      await prisma.user.create({
        data: { email, name: "Admin", passwordHash: await bcrypt.hash(password, 12) },
      });
      console.log(`✓ Admin ${email} dibuat`);
    }
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
