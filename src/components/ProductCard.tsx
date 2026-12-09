import Link from "next/link";
import { formatRupiah } from "@/lib/format";

export type ProductCardData = {
  slug: string;
  name: string;
  shortDescription: string;
  imageUrl: string;
  imageAlt: string;
  priceWeekday: number | null;
  priceWeekend: number | null;
  priceLabel: string | null;
  capacity: number | null;
  category: { name: string };
};

export function PriceText({ p }: { p: Pick<ProductCardData, "priceWeekday" | "priceWeekend" | "priceLabel"> }) {
  if (p.priceLabel) return <span>{p.priceLabel}</span>;
  if (p.priceWeekday && p.priceWeekend)
    return (
      <span>
        {formatRupiah(p.priceWeekday)} <span className="font-normal text-stone-600">weekday</span> ·{" "}
        {formatRupiah(p.priceWeekend)} <span className="font-normal text-stone-600">weekend</span>
      </span>
    );
  if (p.priceWeekday) return <span>Mulai {formatRupiah(p.priceWeekday)}</span>;
  return <span>Tanyakan harga via WhatsApp</span>;
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <article className="card group flex flex-col overflow-hidden">
      <Link href={`/produk/${product.slug}`} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          width={800}
          height={560}
          loading="lazy"
          className="aspect-[10/7] w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-wood">
          {product.category.name}
          {product.capacity ? ` · maks. ${product.capacity} orang` : ""}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold text-forest-dark">
          <Link href={`/produk/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-700">{product.shortDescription}</p>
        <p className="mt-4 text-sm font-semibold text-forest">
          <PriceText p={product} />
          {!product.priceLabel && (product.priceWeekday || product.priceWeekend) && (
            <span className="font-normal text-stone-600"> / malam</span>
          )}
        </p>
      </div>
    </article>
  );
}
