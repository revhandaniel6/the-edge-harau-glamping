export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export const TIMEZONE = "Asia/Jakarta";

export const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/produk", label: "Tenda & Layanan" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang", label: "Tentang" },
  { href: "/kontak", label: "Kontak" },
] as const;

export const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"] as const;

// Koordinat dari listing Google Maps The Edge Harau Glamping
export const DEFAULT_COORDS = { lat: -0.1048199, lng: 100.6659177 };

export function mapsEmbedUrl(lat: number, lng: number) {
  return `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
}
