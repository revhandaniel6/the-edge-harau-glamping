import "server-only";
import { createHash } from "crypto";
import { headers } from "next/headers";
import { prisma } from "./prisma";

/** Ambil IP pengunjung lalu hash (IP mentah tidak disimpan di database). */
export async function getClientKey(scope: string) {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || h.get("x-real-ip") || "unknown";
  const salt = process.env.AUTH_SECRET || "edge-harau";
  const hash = createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
  return `${scope}:${hash}`;
}

/**
 * Rate limit berbasis tabel database — tetap bekerja di Vercel serverless
 * karena tidak bergantung pada memori satu instance.
 * Mengembalikan true jika permintaan masih diizinkan.
 */
export async function checkRateLimit(key: string, limit: number, windowSeconds: number) {
  const since = new Date(Date.now() - windowSeconds * 1000);

  // bersihkan catatan lama (lebih dari 1 hari) sesekali
  if (Math.random() < 0.05) {
    await prisma.rateLimitHit.deleteMany({
      where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } },
    });
  }

  const count = await prisma.rateLimitHit.count({
    where: { key, createdAt: { gte: since } },
  });
  if (count >= limit) return false;

  await prisma.rateLimitHit.create({ data: { key } });
  return true;
}
