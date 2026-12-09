import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import GoogleRatingBadge from "@/components/GoogleRatingBadge";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";
import { CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { getBusinessInfo, getOpeningHours, getProducts } from "@/lib/data";
import { HIGHLIGHTS } from "@/lib/defaults";
import { waLink } from "@/lib/format";

export default async function HomePage() {
  const [info, hours, featured] = await Promise.all([
    getBusinessInfo(),
    getOpeningHours(),
    getProducts({ featured: true }),
  ]);
  const waMessage = `Halo ${info.name}, saya ingin reservasi tenda. Apakah masih tersedia?`;

  return (
    <>
      <LocalBusinessJsonLd info={info} hours={hours} offers={featured} />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-forest-dark text-white">
        <img
          src="/images/placeholder/hero.svg"
          alt="Ilustrasi sementara tenda glamping di kaki tebing Lembah Harau"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-70"
          fetchPriority="high"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark via-forest-dark/70 to-forest-dark/30" aria-hidden="true" />
        <div className="container-page flex min-h-[78svh] flex-col justify-end pb-14 pt-24 sm:justify-center sm:pb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lamp">Lembah Harau · Sumatera Barat</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">
            Menginap mewah di kaki tebing Lembah Harau
          </h1>
          <p className="mt-4 max-w-xl text-base text-canvas sm:text-lg">
            17 tenda glamping dengan kamar mandi pribadi, udara sejuk dekat sungai, dan view langsung tebing cadas setinggi ±150 meter.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/reservasi" className="btn-lamp text-base">
              Reservasi Sekarang
            </Link>
            <a href={waLink(info.whatsapp1, waMessage)} target="_blank" rel="noopener noreferrer" className="btn-wa text-base">
              <WhatsAppIcon /> Tanya via WhatsApp
            </a>
          </div>
          <div className="mt-6">
            <GoogleRatingBadge rating={info.googleRating} count={info.googleReviewCount} href={info.mapsListingUrl} dark />
          </div>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="judul-keunggulan">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-wood">Kenapa The Edge</p>
          <h2 id="judul-keunggulan" className="section-title mt-2">
            Alam yang megah, tenda yang nyaman
          </h2>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <li key={h.title} className="card p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-canvas text-forest">
                <CheckIcon />
              </span>
              <h3 className="mt-4 text-lg font-bold text-forest-dark">{h.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-stone-700">{h.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* PRODUK UNGGULAN */}
      <section className="bg-canvas/50 py-16 sm:py-20" aria-labelledby="judul-tenda">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-wood">Pilihan Tenda</p>
              <h2 id="judul-tenda" className="section-title mt-2">
                Tenda unggulan kami
              </h2>
            </div>
            <Link href="/produk" className="btn-outline self-start sm:self-auto">
              Lihat semua layanan
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <p className="mt-6 text-sm text-stone-700">
            * {info.priceDisclaimer} Tarif weekend berlaku untuk malam Jumat dan malam Sabtu.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16 sm:py-20">
        <div className="overflow-hidden rounded-3xl bg-wood px-6 py-12 text-white sm:px-12">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Siap healing di Lembah Harau?</h2>
          <p className="mt-3 max-w-xl text-canvas-light">
            Isi formulir reservasi, lalu konfirmasi langsung dengan tim kami lewat WhatsApp. {info.receptionNote}.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/reservasi" className="btn-lamp">
              Isi Formulir Reservasi
            </Link>
            <a href={waLink(info.whatsapp1, waMessage)} target="_blank" rel="noopener noreferrer" className="btn border border-white text-white hover:bg-white hover:text-wood">
              <WhatsAppIcon /> Chat WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
