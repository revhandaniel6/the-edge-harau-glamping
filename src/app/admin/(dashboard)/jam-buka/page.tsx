import type { Metadata } from "next";
import { getOpeningHours } from "@/lib/data";
import { DAY_NAMES } from "@/lib/site";
import AdminForm from "../AdminForm";
import { saveHours } from "../actions";

export const metadata: Metadata = { title: "Jam Buka" };

export default async function HoursPage() {
  const hours = await getOpeningHours();
  const order = [1, 2, 3, 4, 5, 6, 0];

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Jam Buka</h1>
      <p className="max-w-2xl text-sm text-stone-700">
        Jam ini dipakai untuk status &quot;Sedang buka / tutup&quot; di halaman Kontak (zona waktu WIB). Centang &quot;24 jam&quot; untuk
        resepsionis yang buka sepanjang hari. Jam check-in/check-out diatur di menu Info Usaha.
      </p>
      <AdminForm action={saveHours} submitLabel="Simpan jam buka" className="card max-w-3xl p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="text-left text-stone-700">
                <th scope="col" className="py-2 font-medium">Hari</th>
                <th scope="col" className="py-2 font-medium">Buka</th>
                <th scope="col" className="py-2 font-medium">Tutup</th>
                <th scope="col" className="py-2 font-medium">24 jam</th>
                <th scope="col" className="py-2 font-medium">Libur</th>
              </tr>
            </thead>
            <tbody>
              {order.map((d) => {
                const h = hours.find((x) => x.dayOfWeek === d);
                return (
                  <tr key={d} className="border-t border-stone-200">
                    <th scope="row" className="py-2 text-left font-medium">{DAY_NAMES[d]}</th>
                    <td className="py-2 pr-2">
                      <label className="sr-only" htmlFor={`open-${d}`}>Jam buka {DAY_NAMES[d]}</label>
                      <input id={`open-${d}`} name={`open-${d}`} type="time" defaultValue={h?.openTime ?? "08:00"} className="input py-2" />
                    </td>
                    <td className="py-2 pr-2">
                      <label className="sr-only" htmlFor={`close-${d}`}>Jam tutup {DAY_NAMES[d]}</label>
                      <input id={`close-${d}`} name={`close-${d}`} type="time" defaultValue={h?.closeTime ?? "22:00"} className="input py-2" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" name={`is24h-${d}`} defaultChecked={h?.is24h} aria-label={`${DAY_NAMES[d]} buka 24 jam`} className="h-5 w-5 accent-forest" />
                    </td>
                    <td className="py-2">
                      <input type="checkbox" name={`closed-${d}`} defaultChecked={h?.isClosed} aria-label={`${DAY_NAMES[d]} libur`} className="h-5 w-5 accent-forest" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AdminForm>
    </div>
  );
}
