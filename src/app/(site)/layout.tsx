import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { getBusinessInfo } from "@/lib/data";

// Data diambil dari database setiap permintaan, jadi perubahan di admin langsung tampil.
export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const info = await getBusinessInfo();
  return (
    <>
      <Header name={info.name} />
      <main id="konten">{children}</main>
      <Footer info={info} />
      <FloatingWhatsApp phone={info.whatsapp1} name={info.name} />
    </>
  );
}
