import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import GoogleRatingBadge from "@/components/GoogleRatingBadge";
import { CheckIcon } from "@/components/Icons";
import { getBusinessInfo } from "@/lib/data";
import { HIGHLIGHTS } from "@/lib/defaults";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali The Edge Harau Glamping: 17 tenda mewah di Lembah Harau, Lima Puluh Kota, Sumatera Barat, dengan view tebing cadas ±150 meter.",
  alternates: { canonical: "/tentang" },
  openGraph: { title: "Tentang The Edge Harau Glamping", url: "/tentang" },
};

export default async function AboutPage() {
  const info = await getBusinessInfo();
  return (
    <>
      <PageHero eyebrow="Tentang Kami" title={info.name} subtitle={info.tagline} />

      <section className="container-page grid gap-10 py-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">Glamping di tengah tebing raksasa</h2>
          <p className="mt-4 leading-relaxed text-stone-800">{info.description}</p>
          <p className="mt-4 leading-relaxed text-stone-800">
            Lembah Harau dikenal dengan tebing-tebing cadas yang menjulang seperti tembok raksasa dan aliran sungai yang jernih. Di sinilah
            kami menghadirkan pengalaman berkemah yang nyaman: tenda dengan kasur empuk, kamar mandi pribadi berair panas, serta area
            outdoor untuk api unggun dan BBQ bersama.
          </p>
          <div className="mt-6">
            <GoogleRatingBadge rating={info.googleRating} count={info.googleReviewCount} href={info.mapsListingUrl} />
          </div>
        </div>
        <img
          src="/images/placeholder/tebing.svg"
          alt="Ilustrasi sementara tebing cadas Lembah Harau"
          width={1000}
          height={700}
          className="aspect-[10/7] w-full rounded-3xl object-cover"
        />
      </section>

      <section className="bg-canvas/50 py-12">
        <div className="container-page">
          <h2 className="section-title">Yang kami tawarkan</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map((h) => (
              <li key={h.title} className="flex gap-3 rounded-2xl bg-white p-5">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <h3 className="font-bold text-forest-dark">{h.title}</h3>
                  <p className="text-sm text-stone-700">{h.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/produk" className="btn-primary">Lihat pilihan tenda</Link>
            <Link href="/kontak" className="btn-outline">Lokasi & kontak</Link>
          </div>
        </div>
      </section>
    </>
  );
}
