import type { BusinessData } from "@/lib/defaults";
import { SITE_URL } from "@/lib/site";
import { toWaNumber } from "@/lib/format";

type Hour = { dayOfWeek: number; openTime: string; closeTime: string; is24h: boolean; isClosed: boolean };
type Offer = { name: string; priceWeekday: number | null; slug: string };

const SCHEMA_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** JSON-LD LodgingBusiness. Sengaja TIDAK memuat aggregateRating/review. */
export default function LocalBusinessJsonLd({
  info,
  hours,
  offers = [],
}: {
  info: BusinessData;
  hours: Hour[];
  offers?: Offer[];
}) {
  const sameAs = [info.instagramUrl, info.tiktokUrl, info.mapsListingUrl].filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@type": ["LodgingBusiness", "Campground"],
    "@id": `${SITE_URL}/#business`,
    name: info.name,
    description: info.description,
    url: SITE_URL,
    image: `${SITE_URL}/opengraph-image`,
    telephone: `+${toWaNumber(info.whatsapp1)}`,
    priceRange: "Rp450.000 – Rp1.200.000",
    currenciesAccepted: "IDR",
    checkinTime: info.checkInTime,
    checkoutTime: info.checkOutTime,
    numberOfRooms: 17,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lubuak Limpato, Jl. Lembah Harau, Tarantang",
      addressLocality: "Kec. Harau, Kabupaten Lima Puluh Kota",
      addressRegion: "Sumatera Barat",
      postalCode: "26271",
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: info.latitude, longitude: info.longitude },
    hasMap: info.mapsListingUrl,
    sameAs,
    amenityFeature: ["Kamar mandi pribadi", "Air panas", "Wi-Fi", "Kolam renang", "Parkir gratis", "Area piknik", "Api unggun", "BBQ"].map(
      (name) => ({ "@type": "LocationFeatureSpecification", name, value: true })
    ),
    openingHoursSpecification: hours
      .filter((h) => !h.isClosed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: SCHEMA_DAYS[h.dayOfWeek],
        opens: h.is24h ? "00:00" : h.openTime,
        closes: h.is24h ? "23:59" : h.closeTime,
      })),
    makesOffer: offers
      .filter((o) => o.priceWeekday)
      .map((o) => ({
        "@type": "Offer",
        name: o.name,
        url: `${SITE_URL}/produk/${o.slug}`,
        priceCurrency: "IDR",
        price: o.priceWeekday,
      })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
