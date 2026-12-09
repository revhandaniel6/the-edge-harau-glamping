import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ReservationForm from "./ReservationForm";
import { getBookableProducts, getBusinessInfo } from "@/lib/data";
import { jakartaDateString } from "@/lib/format";

export const metadata: Metadata = {
  title: "Reservasi",
  description: "Isi formulir reservasi tenda glamping The Edge Harau, lihat estimasi biaya, lalu konfirmasi lewat WhatsApp.",
  alternates: { canonical: "/reservasi" },
  openGraph: { title: "Reservasi — The Edge Harau Glamping", url: "/reservasi" },
};

type Props = { searchParams: Promise<{ tenda?: string }> };

export default async function ReservationPage({ searchParams }: Props) {
  const sp = await searchParams;
  const [products, info] = await Promise.all([getBookableProducts(), getBusinessInfo()]);
  const preselected = products.find((p) => p.slug === sp.tenda)?.id ?? products[0]?.id ?? "";

  return (
    <>
      <PageHero
        eyebrow="Reservasi"
        title="Pesan tenda Anda"
        subtitle="Isi data di bawah. Pesanan tersimpan di sistem kami, lalu Anda konfirmasi lewat WhatsApp untuk cek ketersediaan dan pembayaran."
      />
      <section className="container-page py-10">
        {products.length === 0 ? (
          <p className="card p-8 text-center text-stone-700">Belum ada tenda yang bisa dipesan online. Silakan hubungi kami via WhatsApp.</p>
        ) : (
          <ReservationForm
            products={products}
            preselectedId={preselected}
            today={jakartaDateString()}
            checkInTime={info.checkInTime}
            checkOutTime={info.checkOutTime}
            disclaimer={info.priceDisclaimer}
          />
        )}
      </section>
    </>
  );
}
