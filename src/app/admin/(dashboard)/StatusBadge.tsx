import type { OrderStatus } from "@prisma/client";

export const STATUS_LABEL: Record<OrderStatus, string> = {
  BARU: "Baru",
  DIPROSES: "Diproses",
  SELESAI: "Selesai",
  BATAL: "Batal",
};

const STYLE: Record<OrderStatus, string> = {
  BARU: "bg-amber-100 text-amber-900",
  DIPROSES: "bg-blue-100 text-blue-900",
  SELESAI: "bg-green-100 text-green-900",
  BATAL: "bg-stone-200 text-stone-800",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STYLE[status]}`}>{STATUS_LABEL[status]}</span>;
}
