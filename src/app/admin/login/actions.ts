"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validation";

export async function loginAction(_prev: { error?: string } | null, formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const parsed = loginSchema.safeParse({ email, password: formData.get("password") ?? "" });
  if (!parsed.success) return { error: "Email atau password tidak valid." };

  // maksimal 8 percobaan login per 15 menit per pengunjung
  const allowed = await checkRateLimit(await getClientKey("login"), 8, 900);
  if (!allowed) return { error: "Terlalu banyak percobaan login. Coba lagi 15 menit lagi." };

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/admin" });
  } catch (error) {
    if (error instanceof AuthError) return { error: "Email atau password salah." };
    throw error; // redirect sukses dilempar sebagai error khusus Next.js
  }
  return null;
}
