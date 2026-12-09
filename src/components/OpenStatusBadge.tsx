"use client";

import { useEffect, useState } from "react";
import { getOpenStatus, type HourRow, type OpenStatus } from "@/lib/hours";

/** Status buka/tutup (WIB). Dihitung di server lalu diperbarui tiap menit di browser. */
export default function OpenStatusBadge({ hours, initial }: { hours: HourRow[]; initial: OpenStatus }) {
  const [status, setStatus] = useState(initial);

  useEffect(() => {
    const tick = () => setStatus(getOpenStatus(hours));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, [hours]);

  return (
    <div role="status" aria-live="polite" className="flex flex-wrap items-center gap-3">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold ${
          status.isOpen ? "bg-green-100 text-green-900" : "bg-red-100 text-red-900"
        }`}
      >
        <span className={`h-2.5 w-2.5 rounded-full ${status.isOpen ? "bg-green-600" : "bg-red-600"}`} aria-hidden="true" />
        {status.label}
      </span>
      <span className="text-sm text-stone-700">
        {status.detail} · Sekarang {status.nowLabel}
      </span>
    </div>
  );
}
