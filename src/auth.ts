import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";

const DUMMY_HASH = bcrypt.hashSync("dummy-password-untuk-timing", 10);

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Email & Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(raw) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
        if (!user) {
          // tetap jalankan bcrypt agar waktu respons tidak membocorkan email terdaftar
          await bcrypt.compare(parsed.data.password, DUMMY_HASH);
          return null;
        }
        const ok = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!ok) return null;
        return { id: user.id, email: user.email, name: user.name };
      },
    }),
  ],
});

/** Wajib dipanggil di setiap server action / halaman admin. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Tidak diizinkan. Silakan login sebagai admin.");
  return session;
}
