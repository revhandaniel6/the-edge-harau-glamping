import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import AdminForm from "../AdminForm";
import ConfirmButton from "../ConfirmButton";
import { deleteGallery, saveGallery } from "../actions";

export const metadata: Metadata = { title: "Galeri" };

export default async function AdminGalleryPage() {
  const images = await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Galeri</h1>
      <p className="max-w-2xl text-sm text-stone-700">
        Isi URL gambar dengan path file di folder <code>public/images</code> (contoh: <code>/images/foto/tenda-1.jpg</code>) atau URL
        https:// dari penyimpanan gambar (misalnya Supabase Storage). Tulis teks alt yang menjelaskan isi foto.
      </p>

      <section aria-labelledby="tambah-foto">
        <h2 id="tambah-foto" className="mb-3 font-bold">Tambah foto</h2>
        <AdminForm action={saveGallery} submitLabel="Tambah foto" className="card max-w-2xl p-5" resetOnSuccess>
          <GalleryFields prefix="new" />
        </AdminForm>
      </section>

      <section aria-labelledby="daftar-foto">
        <h2 id="daftar-foto" className="mb-3 font-bold">Foto ({images.length})</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {images.map((img) => (
            <li key={img.id} className="card p-4">
              <img src={img.imageUrl} alt={img.alt} className="mb-3 aspect-[4/3] w-full rounded-xl object-cover" loading="lazy" />
              <AdminForm action={saveGallery} submitLabel="Simpan">
                <input type="hidden" name="id" value={img.id} />
                <GalleryFields prefix={img.id} values={img} />
              </AdminForm>
              <form action={deleteGallery} className="mt-3">
                <input type="hidden" name="id" value={img.id} />
                <ConfirmButton message={`Hapus foto "${img.title}"?`}>Hapus</ConfirmButton>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function GalleryFields({
  prefix,
  values,
}: {
  prefix: string;
  values?: { title: string; alt: string; imageUrl: string; category: string; sortOrder: number };
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <label htmlFor={`title-${prefix}`} className="label">Judul *</label>
        <input id={`title-${prefix}`} name="title" required defaultValue={values?.title} className="input" />
      </div>
      <div>
        <label htmlFor={`cat-${prefix}`} className="label">Kategori</label>
        <input id={`cat-${prefix}`} name="category" defaultValue={values?.category ?? "Umum"} className="input" placeholder="Tenda / Alam / Fasilitas" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`url-${prefix}`} className="label">URL gambar *</label>
        <input id={`url-${prefix}`} name="imageUrl" required defaultValue={values?.imageUrl} className="input" placeholder="/images/foto/tenda.jpg" />
      </div>
      <div>
        <label htmlFor={`alt-${prefix}`} className="label">Teks alt *</label>
        <input id={`alt-${prefix}`} name="alt" required defaultValue={values?.alt} className="input" />
      </div>
      <div>
        <label htmlFor={`sort-${prefix}`} className="label">Urutan</label>
        <input id={`sort-${prefix}`} name="sortOrder" type="number" min={0} defaultValue={values?.sortOrder ?? 0} className="input" />
      </div>
    </div>
  );
}
