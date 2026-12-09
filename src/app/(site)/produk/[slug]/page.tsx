import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriceText } from "@/components/ProductCard";
import { CheckIcon, WhatsAppIcon } from "@/components/Icons";
import { getBusinessInfo, getProductBySlug } from "@/lib/data";
import { formatRupiah, waLink } from "@/lib/format";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Layanan tidak ditemukan" };
  const price = product.priceWeekday ? ` Mulai ${formatRupiah(product.priceWeekday)}/malam.` : "";
  return {
    title: product.name,
    description: `${product.shortDescription}${price} The Edge Harau Glamping, Lembah Harau.`,
    alternates: { canonical: `/produk/${product.slug}` },
    openGraph: {
      title: `${product.name} — The Edge Harau Glamping`,
      description: product.shortDescription,
      url: `/produk/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const [product, info] = await Promise.all([getProductBySlug(slug), getBusinessInfo()]);
  if (!product) notFound();

  const waMessage = `Halo ${info.name}, saya tertarik dengan ${product.name}. Boleh info ketersediaan dan harganya?`;

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: product.category.name,
    image: product.imageUrl.startsWith("/") ? `${SITE_URL}${product.imageUrl}` : product.imageUrl,
    brand: { "@type": "Brand", name: info.name },
    ...(product.priceWeekday
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "IDR",
            price: product.priceWeekday,
            url: `${SITE_URL}/produk/${product.slug}`,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };

  return (
    <article className="container-page py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, "\\u003c") }} />

      <nav aria-label="Breadcrumb" className="text-sm text-stone-700">
        <ol className="flex flex-wrap items-center gap-1">
          <li>
            <Link href="/" className="hover:underline">Beranda</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/produk" className="hover:underline">Tenda & Layanan</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-medium text-ink">{product.name}</li>
        </ol>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          width={1000}
          height={700}
          className="aspect-[10/7] w-full rounded-3xl object-cover shadow-sm"
        />

        <div>
          <Link
            href={`/produk?kategori=${product.category.slug}`}
            className="text-sm font-semibold uppercase tracking-wide text-wood hover:underline"
          >
            {product.category.name}
          </Link>
          <h1 className="mt-2 font-display text-4xl font-bold text-forest-dark">{product.name}</h1>
          <p className="mt-4 text-lg font-semibold text-forest">
            <PriceText p={product} />
            {!product.priceLabel && (product.priceWeekday || product.priceWeekend) && <span className="font-normal text-stone-600"> / malam</span>}
          </p>
          <p className="mt-1 text-sm text-stone-700">* {info.priceDisclaimer}</p>

          <p className="mt-6 leading-relaxed text-stone-800">{product.description}</p>

          {product.features.length > 0 && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-forest" /> {f}
                </li>
              ))}
            </ul>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-canvas/60 p-4 text-sm">
            <div>
              <dt className="text-stone-700">Check-in</dt>
              <dd className="font-semibold">{info.checkInTime.replace(":", ".")} WIB</dd>
            </div>
            <div>
              <dt className="text-stone-700">Check-out</dt>
              <dd className="font-semibold">{info.checkOutTime.replace(":", ".")} WIB</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {product.isBookable && (
              <Link href={`/reservasi?tenda=${product.slug}`} className="btn-lamp">
                Reservasi {product.name}
              </Link>
            )}
            <a href={waLink(info.whatsapp1, waMessage)} target="_blank" rel="noopener noreferrer" className="btn-wa">
              <WhatsAppIcon /> Tanya via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
