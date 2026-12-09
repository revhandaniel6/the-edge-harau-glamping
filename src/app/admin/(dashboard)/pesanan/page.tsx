import type { Metadata } from "next";
import Link from "next/link";
import { OrderStatus, type Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { formatDateID, formatDateTimeWIB, formatPhoneID, formatRupiah, waLink } from "@/lib/format";
import { updateOrderStatus } from "../actions";
import { STATUS_LABEL, StatusBadge } from "../StatusBadge";

export const metadata: Metadata = { title: "Pesanan" };

const PAGE_SIZE = 20;

type Props = { searchParams: Promise<{ status?: string; q?: string; page?: string }> };

export default async function OrdersPage({ searchParams }: Props) {
  const sp = await searchParams;
  const status = (Object.values(OrderStatus) as string[]).includes(sp.status ?? "") ? (sp.status as OrderStatus) : undefined;
  const q = (sp.q ?? "").slice(0, 60).trim();
  const page = Math.max(1, Number(sp.page) || 1);

  const where: Prisma.OrderWhereInput = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { code: { contains: q, mode: "insensitive" } },
            { name: { contains: q, mode: "insensitive" } },
            { phone: { contains: q } },
          ],
        }
      : {}),
  };

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      include: { product: { select: { name: true } } },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    prisma.order.count({ where }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const qs = (over: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { status, q: q || undefined, ...over };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, String(v)));
    const s = p.toString();
    return s ? `/admin/pesanan?${s}` : "/admin/pesanan";
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Pesanan</h1>

      <form action="/admin/pesanan" method="get" className="flex flex-col gap-3 sm:flex-row">
        {status && <input type="hidden" name="status" value={status} />}
        <label htmlFor="q" className="sr-only">Cari pesanan</label>
        <input id="q" name="q" defaultValue={q} placeholder="Cari kode, nama, atau nomor HP" className="input sm:max-w-sm" />
        <button className="btn-primary" type="submit">Cari</button>
      </form>

      <div className="flex flex-wrap gap-2">
        <Link href={qs({ status: undefined, page: undefined })} className={`rounded-full px-3 py-1.5 text-sm ${!status ? "bg-forest text-white" : "bg-white"}`}>
          Semua
        </Link>
        {Object.values(OrderStatus).map((s) => (
          <Link key={s} href={qs({ status: s, page: undefined })} className={`rounded-full px-3 py-1.5 text-sm ${status === s ? "bg-forest text-white" : "bg-white"}`}>
            {STATUS_LABEL[s]}
          </Link>
        ))}
      </div>

      <p className="text-sm text-stone-700">{total} pesanan</p>

      {orders.length === 0 ? (
        <p className="card p-6 text-sm text-stone-700">Tidak ada pesanan.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-bold">
                    {o.code} <StatusBadge status={o.status} />
                  </p>
                  <p className="text-xs text-stone-600">Masuk {formatDateTimeWIB(o.createdAt)}</p>
                </div>
                <form action={updateOrderStatus} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={o.id} />
                  <label htmlFor={`status-${o.id}`} className="sr-only">Ubah status {o.code}</label>
                  <select id={`status-${o.id}`} name="status" defaultValue={o.status} className="input w-auto py-2 text-sm">
                    {Object.values(OrderStatus).map((s) => (
                      <option key={s} value={s}>{STATUS_LABEL[s]}</option>
                    ))}
                  </select>
                  <button type="submit" className="btn-primary px-4">Simpan</button>
                </form>
              </div>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
                <div><dt className="text-stone-600">Tamu</dt><dd className="font-medium">{o.name}</dd></div>
                <div>
                  <dt className="text-stone-600">WhatsApp</dt>
                  <dd>
                    <a className="font-medium text-forest underline" href={waLink(o.phone, `Halo ${o.name}, kami dari The Edge Harau Glamping terkait reservasi ${o.code}.`)} target="_blank" rel="noopener noreferrer">
                      {formatPhoneID(o.phone)}
                    </a>
                  </dd>
                </div>
                <div><dt className="text-stone-600">Tenda</dt><dd className="font-medium">{o.product.name} × {o.units}</dd></div>
                <div><dt className="text-stone-600">Tamu / malam</dt><dd className="font-medium">{o.guests} orang · {o.nights} malam</dd></div>
                <div><dt className="text-stone-600">Check-in</dt><dd className="font-medium">{formatDateID(o.checkIn)}</dd></div>
                <div><dt className="text-stone-600">Check-out</dt><dd className="font-medium">{formatDateID(o.checkOut)}</dd></div>
                <div><dt className="text-stone-600">Estimasi</dt><dd className="font-semibold text-forest">{formatRupiah(o.estimatedTotal)}</dd></div>
                {o.email && <div><dt className="text-stone-600">Email</dt><dd className="break-all font-medium">{o.email}</dd></div>}
              </dl>
              {o.notes && <p className="mt-3 rounded-lg bg-stone-100 p-3 text-sm"><span className="font-medium">Catatan:</span> {o.notes}</p>}
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && (
        <nav aria-label="Halaman pesanan" className="flex items-center gap-3 text-sm">
          {page > 1 && <Link href={qs({ page: String(page - 1) })} className="btn-outline px-4">Sebelumnya</Link>}
          <span>Halaman {page} dari {pages}</span>
          {page < pages && <Link href={qs({ page: String(page + 1) })} className="btn-outline px-4">Berikutnya</Link>}
        </nav>
      )}
    </div>
  );
}
