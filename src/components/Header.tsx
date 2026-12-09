import Link from "next/link";
import { NAV_LINKS } from "@/lib/site";
import MobileNav from "./MobileNav";

export default function Header({ name }: { name: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-canvas/60 bg-canvas-light/95 backdrop-blur">
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded focus:bg-forest focus:px-3 focus:py-2 focus:text-white"
      >
        Lewati ke konten
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 text-forest-dark" aria-label={`${name} — Beranda`}>
          <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#2F5D3A" />
            <path d="M6 24 L16 8 L26 24 Z" fill="#E8DCC4" />
            <path d="M16 8 L16 24" stroke="#8B5E3C" strokeWidth="2" />
            <circle cx="24" cy="9" r="2.5" fill="#F2B544" />
          </svg>
          <span className="font-display text-lg font-bold leading-tight">
            The Edge <span className="text-wood">Harau</span>
          </span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-canvas"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/reservasi" className="btn-lamp ml-2">
                Reservasi
              </Link>
            </li>
          </ul>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
