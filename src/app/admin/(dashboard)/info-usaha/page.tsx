import type { Metadata } from "next";
import { getBusinessInfo } from "@/lib/data";
import AdminForm from "../AdminForm";
import { saveBusiness } from "../actions";

export const metadata: Metadata = { title: "Info Usaha" };

type Field = { name: string; label: string; type?: string; textarea?: boolean; hint?: string; step?: string; full?: boolean };

const FIELDS: Field[] = [
  { name: "name", label: "Nama usaha *" },
  { name: "tagline", label: "Tagline *" },
  { name: "description", label: "Deskripsi *", textarea: true, full: true },
  { name: "address", label: "Alamat *", textarea: true, full: true },
  { name: "whatsapp1", label: "WhatsApp reservasi 1 *", hint: "Format 08xxxxxxxxxx" },
  { name: "whatsapp2", label: "WhatsApp reservasi 2" },
  { name: "instagramUrl", label: "URL Instagram", type: "url" },
  { name: "tiktokUrl", label: "URL TikTok", type: "url" },
  { name: "checkInTime", label: "Jam check-in *", type: "time" },
  { name: "checkOutTime", label: "Jam check-out *", type: "time" },
  { name: "receptionNote", label: "Catatan resepsionis *", hint: "mis. Resepsionis 24 jam" },
  { name: "priceDisclaimer", label: "Catatan harga *", hint: "Tampil di bawah daftar harga" },
  { name: "mapsShareUrl", label: "Link Google Maps (share) *", type: "url", full: true },
  { name: "mapsListingUrl", label: "Link listing Google Maps *", type: "url", full: true, hint: "Dipakai untuk badge rating & schema" },
  { name: "latitude", label: "Latitude *", type: "number", step: "any" },
  { name: "longitude", label: "Longitude *", type: "number", step: "any" },
  { name: "googleRating", label: "Rating Google (0–5)", type: "number", step: "0.1", hint: "Isi sesuai angka asli di Google Maps. Kosongkan untuk menyembunyikan." },
  { name: "googleReviewCount", label: "Jumlah ulasan Google", type: "number", step: "1", hint: "Angka asli dari Google Maps." },
];

export default async function BusinessInfoPage() {
  const info = await getBusinessInfo();
  const values = info as unknown as Record<string, string | number>;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Info Usaha</h1>
      <AdminForm action={saveBusiness} submitLabel="Simpan info usaha" className="card max-w-3xl p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.name} className={f.full ? "sm:col-span-2" : undefined}>
              <label htmlFor={f.name} className="label">{f.label}</label>
              {f.textarea ? (
                <textarea id={f.name} name={f.name} rows={3} defaultValue={String(values[f.name] ?? "")} className="input" />
              ) : (
                <input
                  id={f.name}
                  name={f.name}
                  type={f.type ?? "text"}
                  step={f.step}
                  defaultValue={values[f.name] === 0 && f.name.startsWith("google") ? "" : String(values[f.name] ?? "")}
                  className="input"
                />
              )}
              {f.hint && <p className="mt-1 text-xs text-stone-600">{f.hint}</p>}
            </div>
          ))}
        </div>
      </AdminForm>
    </div>
  );
}
