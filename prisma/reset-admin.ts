/* eslint-disable no-console */
// Reset / buat akun admin dari ADMIN_EMAIL & ADMIN_PASSWORD di .env
// Jalankan: npm run admin:reset
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Isi ADMIN_EMAIL dan ADMIN_PASSWORD di file .env terlebih dahulu.");
  if (password.length < 10) throw new Error("ADMIN_PASSWORD minimal 10 karakter.");

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, name: "Admin", passwordHash },
  });
  console.log(`✓ Password admin ${email} sudah diperbarui.`);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e instanceof Error ? e.message : e);
    await prisma.$disconnect();
    process.exit(1);
  });
