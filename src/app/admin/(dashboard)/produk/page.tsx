import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatRupiah } from "@/lib/format";
import { deleteProduct } from "../actions";
import ConfirmButton from "../ConfirmButton";

export const metadata: Metadata = { title: "Produk" };

type Props = { searchParams: Promise<{ saved?: string; deleted?: string; deactivated?: string }> };

export default async function AdminProductsPage({ searchParams }: Props) {
  const sp = await searchParams;
  const products = await prisma.product.findMany({
    include: { category: true, _count: { select: { orders: true } } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  const notice = sp.saved ? "Produk disimpan." : sp.deleted ? "Produk dihapus." : sp.deactivated ? "Produk sudah punya pesanan, jadi dinonaktifkan (tidak dihapus)." : null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold text-forest-dark">Produk & Layanan</h1>
        <Link href="/admin/produk/baru" className="btn-lamp">+ Tambah produk</Link>
      </div>
      {notice && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-900">{notice}</p>}

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead className="bg-stone-50 text-left text-stone-700">
            <tr>
              <th scope="col" className="p-3 font-medium">Nama</th>
              <th scope="col" className="p-3 font-medium">Kategori</th>
              <th scope="col" className="p-3 font-medium">Harga</th>
              <th scope="col" className="p-3 font-medium">Status</th>
              <th scope="col" className="p-3 font-medium"><span className="sr-only">Aksi</span></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-stone-200">
                <td className="p-3">
                  <span className="font-semibold">{p.name}</span>
                  <span className="block text-xs text-stone-600">/produk/{p.slug}</span>
                </td>
                <td className="p-3">{p.category.name}</td>
                <td className="p-3">
                  {p.priceLabel ?? (p.priceWeekday ? `${formatRupiah(p.priceWeekday)}${p.priceWeekend ? ` / ${formatRupiah(p.priceWeekend)}` : ""}` : "—")}
                </td>
                <td className="p-3 text-xs">
                  {p.isActive ? "Tampil" : "Disembunyikan"}
                  {p.isFeatured && " · Unggulan"}
                  {p.isBookable && " · Bisa dipesan"}
                </td>
                <td className="p-3">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/produk/${p.id}`} className="btn-outline px-4 py-1.5">Edit</Link>
                    <form action={deleteProduct}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton message={`Hapus ${p.name}?${p._count.orders ? " Produk ini punya pesanan, jadi akan dinonaktifkan saja." : ""}`}>
                        Hapus
                      </ConfirmButton>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
