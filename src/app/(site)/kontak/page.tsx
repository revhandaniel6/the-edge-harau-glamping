import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import OpenStatusBadge from "@/components/OpenStatusBadge";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";
import { ClockIcon, InstagramIcon, PinIcon, TikTokIcon, WhatsAppIcon } from "@/components/Icons";
import { getBusinessInfo, getOpeningHours } from "@/lib/data";
import { describeHour, getOpenStatus } from "@/lib/hours";
import { formatPhoneID, handleFromUrl, waLink } from "@/lib/format";
import { DAY_NAMES, mapsEmbedUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description:
    "Alamat, peta Google Maps, jam operasional resepsionis, dan nomor WhatsApp reservasi The Edge Harau Glamping di Lembah Harau.",
  alternates: { canonical: "/kontak" },
  openGraph: { title: "Kontak & Lokasi — The Edge Harau Glamping", url: "/kontak" },
};

export default async function ContactPage() {
  const [info, hours] = await Promise.all([getBusinessInfo(), getOpeningHours()]);
  const plainHours = hours.map(({ dayOfWeek, openTime, closeTime, is24h, isClosed }) => ({ dayOfWeek, openTime, closeTime, is24h, isClosed }));
  const status = getOpenStatus(plainHours);

  return (
    <>
      <LocalBusinessJsonLd info={info} hours={plainHours} />
      <PageHero eyebrow="Kontak" title="Lokasi & kontak" subtitle="Kami siap membantu reservasi Anda. Resepsionis buka 24 jam." />

      <section className="container-page grid gap-8 py-12 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-forest-dark">
              <ClockIcon /> Jam operasional
            </h2>
            <div className="mt-4">
              <OpenStatusBadge hours={plainHours} initial={status} />
            </div>
            <table className="mt-5 w-full text-sm">
              <caption className="sr-only">Jam operasional per hari (WIB)</caption>
              <tbody>
                {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                  <tr key={d} className="border-t border-canvas">
                    <th scope="row" className="py-2 text-left font-medium">{DAY_NAMES[d]}</th>
                    <td className="py-2 text-right text-stone-700">{describeHour(plainHours.find((h) => h.dayOfWeek === d))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 rounded-xl bg-canvas/60 p-3 text-sm">
              {info.receptionNote} · Check-in {info.checkInTime.replace(":", ".")} WIB · Check-out {info.checkOutTime.replace(":", ".")} WIB
            </p>
          </div>

          <div className="card p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-forest-dark">
              <PinIcon /> Alamat
            </h2>
            <address className="mt-3 text-sm not-italic leading-relaxed">{info.address}</address>
            <a href={info.mapsShareUrl} target="_blank" rel="noopener noreferrer" className="btn-outline mt-4">
              Buka di Google Maps
            </a>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-bold text-forest-dark">Reservasi & media sosial</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {[info.whatsapp1, info.whatsapp2].filter(Boolean).map((n) => (
                <li key={n}>
                  <a href={waLink(n)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-forest hover:underline">
                    <WhatsAppIcon /> WhatsApp {formatPhoneID(n)}
                  </a>
                </li>
              ))}
              {info.instagramUrl && (
                <li>
                  <a href={info.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-forest hover:underline">
                    <InstagramIcon /> Instagram {handleFromUrl(info.instagramUrl)}
                  </a>
                </li>
              )}
              {info.tiktokUrl && (
                <li>
                  <a href={info.tiktokUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-forest hover:underline">
                    <TikTokIcon /> TikTok {handleFromUrl(info.tiktokUrl)}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-3">
          <iframe
            title={`Peta lokasi ${info.name}`}
            src={mapsEmbedUrl(info.latitude, info.longitude)}
            className="h-[380px] w-full rounded-3xl border-0 shadow-sm lg:h-full lg:min-h-[560px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
