"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Ringkasan" },
  { href: "/admin/pesanan", label: "Pesanan" },
  { href: "/admin/produk", label: "Produk" },
  { href: "/admin/kategori", label: "Kategori" },
  { href: "/admin/galeri", label: "Galeri" },
  { href: "/admin/jam-buka", label: "Jam Buka" },
  { href: "/admin/info-usaha", label: "Info Usaha" },
  { href: "/admin/akun", label: "Akun" },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Menu admin" className="overflow-x-auto px-3 pb-3 lg:px-3">
      <ul className="flex gap-1 lg:flex-col">
        {LINKS.map((l) => {
          const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
          return (
            <li key={l.href} className="shrink-0">
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-lamp text-ink" : "text-canvas-light hover:bg-white/10"}`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
