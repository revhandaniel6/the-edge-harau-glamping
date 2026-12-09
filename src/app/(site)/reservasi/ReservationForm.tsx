"use client";

import { useActionState, useMemo, useState } from "react";
import { createReservation, type ReservationState } from "./actions";
import { calculateStay } from "@/lib/pricing";
import { formatRupiah } from "@/lib/format";
import { WhatsAppIcon } from "@/components/Icons";

type Product = {
  id: string;
  name: string;
  slug: string;
  priceWeekday: number | null;
  priceWeekend: number | null;
  capacity: number | null;
  priceLabel: string | null;
};

function addDays(date: string, days: number) {
  const [y, m, d] = date.split("-").map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return t.toISOString().slice(0, 10);
}

export default function ReservationForm({
  products,
  preselectedId,
  today,
  checkInTime,
  checkOutTime,
  disclaimer,
}: {
  products: Product[];
  preselectedId: string;
  today: string;
  checkInTime: string;
  checkOutTime: string;
  disclaimer: string;
}) {
  const [state, formAction, pending] = useActionState<ReservationState | null, FormData>(createReservation, null);
  const [productId, setProductId] = useState(preselectedId);
  const [checkIn, setCheckIn] = useState(addDays(today, 1));
  const [checkOut, setCheckOut] = useState(addDays(today, 2));
  const [units, setUnits] = useState(1);
  // field dibuat "controlled" agar isian tidak hilang saat ada error validasi
  const [fields, setFields] = useState({ name: "", phone: "", email: "", guests: "2", notes: "" });
  const bind = (k: keyof typeof fields) => ({
    value: fields[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setFields((f) => ({ ...f, [k]: e.target.value })),
  });

  const product = products.find((p) => p.id === productId);
  const stay = useMemo(
    () => (product ? calculateStay(product, checkIn, checkOut, units) : null),
    [product, checkIn, checkOut, units]
  );

  const errors = state && !state.ok ? state.errors : {};
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${k}-error`} className="field-error">
        {errors[k]}
      </p>
    ) : null;
  const describedBy = (k: string) => (errors[k] ? `${k}-error` : undefined);

  if (state?.ok) {
    const s = state.summary;
    return (
      <div className="card mx-auto max-w-2xl p-6 sm:p-8" role="status" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-widest text-wood">Reservasi tersimpan</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-forest-dark">Terima kasih, {s.name}!</h2>
        <p className="mt-2 text-stone-700">
          Kode reservasi Anda: <strong className="text-ink">{s.code}</strong>. Langkah terakhir: kirim konfirmasi lewat WhatsApp agar tim kami
          bisa mengecek ketersediaan dan menjelaskan pembayaran.
        </p>
        <dl className="mt-6 grid gap-3 rounded-2xl bg-canvas/60 p-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-stone-700">Tenda</dt>
            <dd className="font-semibold">
              {s.productName} × {s.units}
            </dd>
          </div>
          <div>
            <dt className="text-stone-700">Jumlah tamu</dt>
            <dd className="font-semibold">{s.guests} orang</dd>
          </div>
          <div>
            <dt className="text-stone-700">Check-in</dt>
            <dd className="font-semibold">{s.checkIn}</dd>
          </div>
          <div>
            <dt className="text-stone-700">Check-out</dt>
            <dd className="font-semibold">{s.checkOut}</dd>
          </div>
          <div>
            <dt className="text-stone-700">Lama menginap</dt>
            <dd className="font-semibold">
              {s.nights} malam ({s.weekdayNights} weekday, {s.weekendNights} weekend)
            </dd>
          </div>
          <div>
            <dt className="text-stone-700">Estimasi total</dt>
            <dd className="text-lg font-bold text-forest">{s.totalText}</dd>
          </div>
        </dl>
        <p className="mt-3 text-xs text-stone-700">* {disclaimer} Status pesanan belum final sebelum dikonfirmasi oleh tim kami.</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={state.waUrl} target="_blank" rel="noopener noreferrer" className="btn-wa text-base">
            <WhatsAppIcon /> Konfirmasi via WhatsApp
          </a>
          <button type="button" className="btn-outline" onClick={() => window.location.reload()}>
            Buat reservasi lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-3" noValidate>
      <div className="card space-y-5 p-6 sm:p-8 lg:col-span-2">
        {state && !state.ok && state.message && (
          <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">
            {state.message}
          </p>
        )}

        {/* honeypot anti-bot: disembunyikan dari pengguna */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor="productId" className="label">
            Pilih tenda <span className="text-red-700">*</span>
          </label>
          <select
            id="productId"
            name="productId"
            className="input"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            aria-invalid={!!errors.productId}
            aria-describedby={describedBy("productId")}
            required
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
                {p.capacity ? ` — maks. ${p.capacity} orang` : ""}
              </option>
            ))}
          </select>
          {err("productId")}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="checkIn" className="label">
              Check-in <span className="text-red-700">*</span>
            </label>
            <input
              id="checkIn"
              name="checkIn"
              type="date"
              className="input"
              min={today}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                if (e.target.value && e.target.value >= checkOut) setCheckOut(addDays(e.target.value, 1));
              }}
              aria-invalid={!!errors.checkIn}
              aria-describedby={describedBy("checkIn") ?? "checkin-hint"}
              required
            />
            <p id="checkin-hint" className="mt-1 text-xs text-stone-700">Mulai pukul {checkInTime.replace(":", ".")} WIB</p>
            {err("checkIn")}
          </div>
          <div>
            <label htmlFor="checkOut" className="label">
              Check-out <span className="text-red-700">*</span>
            </label>
            <input
              id="checkOut"
              name="checkOut"
              type="date"
              className="input"
              min={checkIn ? addDays(checkIn, 1) : today}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              aria-invalid={!!errors.checkOut}
              aria-describedby={describedBy("checkOut") ?? "checkout-hint"}
              required
            />
            <p id="checkout-hint" className="mt-1 text-xs text-stone-700">Paling lambat pukul {checkOutTime.replace(":", ".")} WIB</p>
            {err("checkOut")}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="guests" className="label">
              Jumlah tamu <span className="text-red-700">*</span>
            </label>
            <input
              id="guests"
              name="guests"
              type="number"
              inputMode="numeric"
              min={1}
              max={60}
              {...bind("guests")}
              className="input"
              aria-invalid={!!errors.guests}
              aria-describedby={describedBy("guests")}
              required
            />
            {err("guests")}
          </div>
          <div>
            <label htmlFor="units" className="label">
              Jumlah tenda <span className="text-red-700">*</span>
            </label>
            <input
              id="units"
              name="units"
              type="number"
              inputMode="numeric"
              min={1}
              max={17}
              value={units}
              onChange={(e) => setUnits(Math.max(1, Math.min(17, Number(e.target.value) || 1)))}
              className="input"
              aria-invalid={!!errors.units}
              aria-describedby={describedBy("units")}
              required
            />
            {err("units")}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="label">
              Nama lengkap <span className="text-red-700">*</span>
            </label>
            <input
              id="name"
              name="name"
              {...bind("name")}
              autoComplete="name"
              className="input"
              aria-invalid={!!errors.name}
              aria-describedby={describedBy("name")}
              required
              maxLength={80}
            />
            {err("name")}
          </div>
          <div>
            <label htmlFor="phone" className="label">
              Nomor WhatsApp <span className="text-red-700">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              {...bind("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="081234567890"
              className="input"
              aria-invalid={!!errors.phone}
              aria-describedby={describedBy("phone")}
              required
              maxLength={20}
            />
            {err("phone")}
          </div>
        </div>

        <div>
          <label htmlFor="email" className="label">
            Email <span className="font-normal text-stone-600">(opsional)</span>
          </label>
          <input
            id="email"
            name="email"
            {...bind("email")}
            type="email"
            autoComplete="email"
            className="input"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            maxLength={120}
          />
          {err("email")}
        </div>

        <div>
          <label htmlFor="notes" className="label">
            Catatan <span className="font-normal text-stone-600">(opsional)</span>
          </label>
          <textarea
            id="notes"
            name="notes"
            {...bind("notes")}
            rows={3}
            maxLength={500}
            className="input"
            placeholder="Misalnya: minta paket BBQ, datang malam, rombongan kantor…"
            aria-invalid={!!errors.notes}
            aria-describedby={describedBy("notes")}
          />
          {err("notes")}
        </div>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Ringkasan estimasi biaya">
        <div className="card p-6">
          <h2 className="font-display text-xl font-bold text-forest-dark">Estimasi biaya</h2>
          {product && stay && stay.nights > 0 ? (
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt>Tenda</dt>
                <dd className="text-right font-medium">{product.name}</dd>
              </div>
              {stay.weekdayNights > 0 && (
                <div className="flex justify-between gap-3">
                  <dt>
                    {stay.weekdayNights} malam weekday × {units}
                  </dt>
                  <dd>{formatRupiah((product.priceWeekday ?? product.priceWeekend ?? 0) * stay.weekdayNights * units)}</dd>
                </div>
              )}
              {stay.weekendNights > 0 && (
                <div className="flex justify-between gap-3">
                  <dt>
                    {stay.weekendNights} malam weekend × {units}
                  </dt>
                  <dd>{formatRupiah((product.priceWeekend ?? product.priceWeekday ?? 0) * stay.weekendNights * units)}</dd>
                </div>
              )}
              <div className="flex justify-between gap-3 border-t border-canvas pt-3 text-base">
                <dt className="font-semibold">Total ({stay.nights} malam)</dt>
                <dd className="font-bold text-forest">
                  {formatRupiah(stay.total)}
                  {product.priceLabel ? "*" : ""}
                </dd>
              </div>
            </dl>
          ) : (
            <p className="mt-4 text-sm text-stone-700">Pilih tanggal check-in dan check-out untuk melihat estimasi.</p>
          )}
          <p className="mt-4 text-xs text-stone-700">
            Tarif weekend berlaku untuk malam Jumat dan Sabtu. {product?.priceLabel ? `*${product.priceLabel}. ` : ""}
            {disclaimer}
          </p>
          <button type="submit" className="btn-lamp mt-6 w-full text-base" disabled={pending}>
            {pending ? "Menyimpan…" : "Kirim Reservasi"}
          </button>
          <p className="mt-3 text-xs text-stone-700">Setelah tersimpan, Anda akan diarahkan untuk konfirmasi via WhatsApp.</p>
        </div>
      </aside>
    </form>
  );
}
