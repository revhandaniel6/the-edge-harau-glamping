import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AdminForm from "../AdminForm";
import ConfirmButton from "../ConfirmButton";
import { deleteCategory, saveCategory } from "../actions";

export const metadata: Metadata = { title: "Kategori" };

type Props = { searchParams: Promise<{ error?: string }> };

export default async function CategoriesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Kategori</h1>
      {sp.error === "dipakai" && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
          Kategori masih dipakai produk. Pindahkan produknya ke kategori lain dulu.
        </p>
      )}

      <section aria-labelledby="tambah-kategori">
        <h2 id="tambah-kategori" className="mb-3 font-bold">Tambah kategori</h2>
        <AdminForm action={saveCategory} submitLabel="Tambah" className="card max-w-xl p-5" resetOnSuccess>
          <div>
            <label htmlFor="new-name" className="label">Nama *</label>
            <input id="new-name" name="name" required className="input" />
          </div>
          <div>
            <label htmlFor="new-desc" className="label">Deskripsi</label>
            <input id="new-desc" name="description" className="input" />
          </div>
          <div>
            <label htmlFor="new-sort" className="label">Urutan</label>
            <input id="new-sort" name="sortOrder" type="number" min={0} defaultValue={categories.length + 1} className="input w-32" />
          </div>
        </AdminForm>
      </section>

      <section aria-labelledby="daftar-kategori" className="space-y-4">
        <h2 id="daftar-kategori" className="font-bold">Daftar kategori</h2>
        {categories.map((c) => (
          <div key={c.id} className="card p-5">
            <AdminForm action={saveCategory} submitLabel="Simpan">
              <input type="hidden" name="id" value={c.id} />
              <div className="grid gap-3 sm:grid-cols-[1fr_2fr_100px]">
                <div>
                  <label htmlFor={`name-${c.id}`} className="label">Nama</label>
                  <input id={`name-${c.id}`} name="name" defaultValue={c.name} required className="input" />
                </div>
                <div>
                  <label htmlFor={`desc-${c.id}`} className="label">Deskripsi</label>
                  <input id={`desc-${c.id}`} name="description" defaultValue={c.description ?? ""} className="input" />
                </div>
                <div>
                  <label htmlFor={`sort-${c.id}`} className="label">Urutan</label>
                  <input id={`sort-${c.id}`} name="sortOrder" type="number" min={0} defaultValue={c.sortOrder} className="input" />
                </div>
              </div>
              <p className="text-xs text-stone-600">/produk?kategori={c.slug} · {c._count.products} produk</p>
            </AdminForm>
            <form action={deleteCategory} className="mt-3">
              <input type="hidden" name="id" value={c.id} />
              <ConfirmButton message={`Hapus kategori ${c.name}?`}>Hapus kategori</ConfirmButton>
            </form>
          </div>
        ))}
      </section>
    </div>
  );
}
