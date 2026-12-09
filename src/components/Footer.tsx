import Link from "next/link";
import type { BusinessData } from "@/lib/defaults";
import { NAV_LINKS } from "@/lib/site";
import { formatPhoneID, handleFromUrl, waLink } from "@/lib/format";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./Icons";

export default function Footer({ info }: { info: BusinessData }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 bg-forest-dark text-canvas-light">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold">{info.name}</p>
          <p className="mt-2 text-sm text-canvas">{info.tagline}</p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-canvas">{info.address}</address>
        </div>

        <nav aria-label="Navigasi footer">
          <p className="font-semibold">Halaman</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-canvas underline-offset-4 hover:text-lamp hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/reservasi" className="text-canvas underline-offset-4 hover:text-lamp hover:underline">
                Reservasi
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-semibold">Reservasi & Info</p>
          <ul className="mt-3 space-y-2 text-sm">
            {[info.whatsapp1, info.whatsapp2].filter(Boolean).map((n) => (
              <li key={n}>
                <a href={waLink(n)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-canvas hover:text-lamp">
                  <WhatsAppIcon className="h-4 w-4" /> {formatPhoneID(n)}
                </a>
              </li>
            ))}
            {info.instagramUrl && (
              <li>
                <a href={info.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-canvas hover:text-lamp">
                  <InstagramIcon className="h-4 w-4" /> {handleFromUrl(info.instagramUrl)}
                </a>
              </li>
            )}
            {info.tiktokUrl && (
              <li>
                <a href={info.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-canvas hover:text-lamp">
                  <TikTokIcon className="h-4 w-4" /> {handleFromUrl(info.tiktokUrl)}
                </a>
              </li>
            )}
          </ul>
          <p className="mt-4 text-sm text-canvas">
            {info.receptionNote} · Check-in {info.checkInTime.replace(":", ".")} · Check-out {info.checkOutTime.replace(":", ".")} WIB
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-4 pb-24 text-xs text-canvas/80 sm:pb-4">
          © {year} {info.name}. Seluruh hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
