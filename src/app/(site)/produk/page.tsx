import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { getBusinessInfo, getCategories, getProducts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tenda & Layanan",
  description:
    "Daftar tenda glamping (Jenggala, Saujana, Sahamparan, Swastamita), paket BBQ, kafe, dan aktivitas di The Edge Harau Glamping, Lembah Harau.",
  alternates: { canonical: "/produk" },
  openGraph: { title: "Tenda & Layanan — The Edge Harau Glamping", url: "/produk" },
};

type Props = { searchParams: Promise<{ kategori?: string; q?: string }> };

export default async function ProductsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const kategori = typeof sp.kategori === "string" ? sp.kategori.slice(0, 60) : "";
  const q = typeof sp.q === "string" ? sp.q.slice(0, 80) : "";

  const [categories, products, info] = await Promise.all([
    getCategories(),
    getProducts({ category: kategori || undefined, q: q || undefined }),
    getBusinessInfo(),
  ]);

  const chip = (slug: string) =>
    `rounded-full border px-4 py-2 text-sm font-medium ${
      kategori === slug ? "border-forest bg-forest text-white" : "border-stone-300 bg-white text-ink hover:border-forest"
    }`;
  const hrefFor = (slug: string) => {
    const params = new URLSearchParams();
    if (slug) params.set("kategori", slug);
    if (q) params.set("q", q);
    const s = params.toString();
    return s ? `/produk?${s}` : "/produk";
  };

  return (
    <>
      <PageHero
        eyebrow="Tenda & Layanan"
        title="Pilih pengalaman menginap Anda"
        subtitle="Empat tipe tenda glamping, paket BBQ, kafe, dan beragam aktivitas alam di Lembah Harau."
      />

      <section className="container-page py-10">
        <form role="search" action="/produk" method="get" className="flex flex-col gap-3 sm:flex-row">
          {kategori && <input type="hidden" name="kategori" value={kategori} />}
          <label htmlFor="cari" className="sr-only">
            Cari tenda atau layanan
          </label>
          <input id="cari" name="q" defaultValue={q} placeholder="Cari tenda, BBQ, aktivitas…" className="input sm:max-w-md" type="search" />
          <button type="submit" className="btn-primary">
            Cari
          </button>
        </form>

        <nav aria-label="Filter kategori" className="mt-5">
          <ul className="flex gap-2 overflow-x-auto pb-2">
            <li className="shrink-0">
              <Link href={hrefFor("")} className={chip("")} aria-current={!kategori ? "page" : undefined}>
                Semua
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id} className="shrink-0">
                <Link href={hrefFor(c.slug)} className={chip(c.slug)} aria-current={kategori === c.slug ? "page" : undefined}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-6 text-sm text-stone-700" aria-live="polite">
          {products.length} hasil{q ? ` untuk "${q}"` : ""}
        </p>

        {products.length === 0 ? (
          <div className="card mt-6 p-8 text-center">
            <p className="text-stone-700">Tidak ada layanan yang cocok. Coba kata kunci lain.</p>
            <Link href="/produk" className="btn-outline mt-4">
              Tampilkan semua
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}

        <p className="mt-8 text-sm text-stone-700">* {info.priceDisclaimer}</p>
      </section>
    </>
  );
}
