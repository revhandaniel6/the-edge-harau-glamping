import type { Category, Product } from "@prisma/client";
import AdminForm from "../AdminForm";
import { saveProduct } from "../actions";

export default function ProductForm({ product, categories }: { product?: Product; categories: Category[] }) {
  return (
    <AdminForm action={saveProduct} submitLabel={product ? "Simpan perubahan" : "Tambah produk"} className="card max-w-3xl p-6">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label">Nama *</label>
          <input id="name" name="name" required defaultValue={product?.name} className="input" />
        </div>
        <div>
          <label htmlFor="slug" className="label">Slug URL (opsional)</label>
          <input id="slug" name="slug" defaultValue={product?.slug} placeholder="otomatis dari nama" className="input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="categoryId" className="label">Kategori *</label>
          <select id="categoryId" name="categoryId" defaultValue={product?.categoryId ?? categories[0]?.id} className="input" required>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="capacity" className="label">Kapasitas (orang per tenda)</label>
          <input id="capacity" name="capacity" type="number" min={0} defaultValue={product?.capacity ?? ""} className="input" />
        </div>
      </div>
      <div>
        <label htmlFor="shortDescription" className="label">Deskripsi singkat *</label>
        <input id="shortDescription" name="shortDescription" required maxLength={200} defaultValue={product?.shortDescription} className="input" />
      </div>
      <div>
        <label htmlFor="description" className="label">Deskripsi lengkap *</label>
        <textarea id="description" name="description" required rows={5} defaultValue={product?.description} className="input" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="priceWeekday" className="label">Harga weekday (Rp)</label>
          <input id="priceWeekday" name="priceWeekday" type="number" min={0} step={1000} defaultValue={product?.priceWeekday ?? ""} className="input" />
        </div>
        <div>
          <label htmlFor="priceWeekend" className="label">Harga weekend (Rp)</label>
          <input id="priceWeekend" name="priceWeekend" type="number" min={0} step={1000} defaultValue={product?.priceWeekend ?? ""} className="input" />
        </div>
        <div>
          <label htmlFor="priceLabel" className="label">Label harga (opsional)</label>
          <input id="priceLabel" name="priceLabel" defaultValue={product?.priceLabel ?? ""} placeholder="mis. Mulai ±Rp700.000" className="input" />
        </div>
      </div>
      <p className="text-xs text-stone-600">
        Kosongkan harga jika tidak ditampilkan. Jika &quot;Label harga&quot; diisi, label itulah yang tampil di website dan total reservasi
        dianggap perkiraan.
      </p>
      <div>
        <label htmlFor="features" className="label">Fasilitas (satu per baris)</label>
        <textarea id="features" name="features" rows={4} defaultValue={product?.features.join("\n")} className="input" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="imageUrl" className="label">URL gambar *</label>
          <input id="imageUrl" name="imageUrl" required defaultValue={product?.imageUrl ?? "/images/placeholder/tenda-jenggala.svg"} className="input" />
          <p className="mt-1 text-xs text-stone-600">Path /images/... atau URL https://</p>
        </div>
        <div>
          <label htmlFor="imageAlt" className="label">Teks alt gambar *</label>
          <input id="imageAlt" name="imageAlt" required defaultValue={product?.imageAlt} className="input" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-4">
        <div>
          <label htmlFor="sortOrder" className="label">Urutan</label>
          <input id="sortOrder" name="sortOrder" type="number" min={0} defaultValue={product?.sortOrder ?? 0} className="input" />
        </div>
        {[
          { name: "isActive", label: "Tampil di website", value: product?.isActive ?? true },
          { name: "isFeatured", label: "Produk unggulan", value: product?.isFeatured ?? false },
          { name: "isBookable", label: "Bisa direservasi", value: product?.isBookable ?? false },
        ].map((c) => (
          <label key={c.name} className="flex items-center gap-2 self-end pb-3 text-sm">
            <input type="checkbox" name={c.name} defaultChecked={c.value} className="h-5 w-5 accent-forest" />
            {c.label}
          </label>
        ))}
      </div>
    </AdminForm>
  );
}
