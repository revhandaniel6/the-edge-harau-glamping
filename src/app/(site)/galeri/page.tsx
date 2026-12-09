import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import { getBusinessInfo, getGallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Galeri",
  description: "Galeri foto tenda glamping, tebing Lembah Harau, api unggun, dan kolam renang di The Edge Harau Glamping.",
  alternates: { canonical: "/galeri" },
  openGraph: { title: "Galeri — The Edge Harau Glamping", url: "/galeri" },
};

export default async function GalleryPage() {
  const [images, info] = await Promise.all([getGallery(), getBusinessInfo()]);
  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Suasana The Edge Harau"
        subtitle="Tenda, tebing, api unggun, dan sudut-sudut favorit tamu kami."
      />
      <section className="container-page py-10">
        {images.length === 0 ? (
          <p className="card p-8 text-center text-stone-700">Belum ada foto di galeri.</p>
        ) : (
          <GalleryGrid images={images.map(({ id, title, alt, imageUrl, category }) => ({ id, title, alt, imageUrl, category }))} />
        )}
        {info.instagramUrl && (
          <p className="mt-8 text-sm text-stone-700">
            Lihat foto dan video terbaru di{" "}
            <a href={info.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline">
              Instagram kami
            </a>
            .
          </p>
        )}
      </section>
    </>
  );
}
