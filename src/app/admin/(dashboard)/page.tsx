import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDateTimeWIB, formatRupiah, jakartaDateString, jakartaMonthString } from "@/lib/format";
import { TIMEZONE } from "@/lib/site";
import { StatusBadge } from "./StatusBadge";

type CountRow = { day: string; total: bigint };

export default async function AdminHome() {
  const today = jakartaDateString();
  const month = jakartaMonthString();

  // Hitung per hari / per bulan berdasarkan waktu WIB (Asia/Jakarta)
  const [daily, monthly, byStatus, recent, totalOrders] = await Promise.all([
    prisma.$queryRaw<CountRow[]>`
      SELECT to_char(("createdAt" AT TIME ZONE 'UTC') AT TIME ZONE ${TIMEZONE}, 'YYYY-MM-DD') AS day, COUNT(*)::bigint AS total
      FROM "Order"
      WHERE "createdAt" >= NOW() - INTERVAL '14 days'
      GROUP BY 1 ORDER BY 1 DESC`,
    prisma.$queryRaw<CountRow[]>`
      SELECT to_char(("createdAt" AT TIME ZONE 'UTC') AT TIME ZONE ${TIMEZONE}, 'YYYY-MM') AS day, COUNT(*)::bigint AS total
      FROM "Order"
      WHERE "createdAt" >= NOW() - INTERVAL '12 months'
      GROUP BY 1 ORDER BY 1 DESC`,
    prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.order.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { product: { select: { name: true } } } }),
    prisma.order.count(),
  ]);

  const todayCount = Number(daily.find((d) => d.day === today)?.total ?? 0);
  const monthCount = Number(monthly.find((d) => d.day === month)?.total ?? 0);
  const newCount = byStatus.find((s) => s.status === "BARU")?._count._all ?? 0;
  const maxDaily = Math.max(1, ...daily.map((d) => Number(d.total)));

  const monthName = (m: string) =>
    new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${m}-01T00:00:00Z`));
  const dayName = (d: string) =>
    new Intl.DateTimeFormat("id-ID", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${d}T00:00:00Z`));

  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Ringkasan</h1>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Pesanan hari ini", value: todayCount },
          { label: "Pesanan bulan ini", value: monthCount },
          { label: "Menunggu diproses (BARU)", value: newCount },
          { label: "Total semua pesanan", value: totalOrders },
        ].map((s) => (
          <li key={s.label} className="card p-5">
            <p className="text-sm text-stone-700">{s.label}</p>
            <p className="mt-1 text-3xl font-bold text-forest">{s.value.toLocaleString("id-ID")}</p>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-5" aria-labelledby="harian">
          <h2 id="harian" className="font-bold text-forest-dark">Pesanan harian (14 hari terakhir)</h2>
          {daily.length === 0 ? (
            <p className="mt-3 text-sm text-stone-700">Belum ada pesanan.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {daily.map((d) => (
                <li key={d.day} className="flex items-center gap-3 text-sm">
                  <span className="w-28 shrink-0 text-stone-700">{dayName(d.day)}</span>
                  <span className="h-3 rounded-full bg-forest" style={{ width: `${(Number(d.total) / maxDaily) * 100}%`, minWidth: "0.5rem" }} aria-hidden="true" />
                  <span className="font-semibold">{Number(d.total)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card p-5" aria-labelledby="bulanan">
          <h2 id="bulanan" className="font-bold text-forest-dark">Pesanan bulanan (12 bulan terakhir)</h2>
          {monthly.length === 0 ? (
            <p className="mt-3 text-sm text-stone-700">Belum ada pesanan.</p>
          ) : (
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="text-left text-stone-700">
                  <th scope="col" className="py-1 font-medium">Bulan</th>
                  <th scope="col" className="py-1 text-right font-medium">Jumlah</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((m) => (
                  <tr key={m.day} className="border-t border-stone-200">
                    <td className="py-2">{monthName(m.day)}</td>
                    <td className="py-2 text-right font-semibold">{Number(m.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      </div>

      <section className="card p-5" aria-labelledby="terbaru">
        <div className="flex items-center justify-between">
          <h2 id="terbaru" className="font-bold text-forest-dark">Pesanan terbaru</h2>
          <Link href="/admin/pesanan" className="text-sm font-semibold text-forest underline">Lihat semua</Link>
        </div>
        {recent.length === 0 ? (
          <p className="mt-3 text-sm text-stone-700">Belum ada pesanan.</p>
        ) : (
          <ul className="mt-4 divide-y divide-stone-200">
            {recent.map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span>
                  <strong>{o.code}</strong> · {o.name} · {o.product.name}
                  <span className="block text-xs text-stone-600">{formatDateTimeWIB(o.createdAt)}</span>
                </span>
                <span className="flex items-center gap-3">
                  {formatRupiah(o.estimatedTotal)}
                  <StatusBadge status={o.status} />
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
