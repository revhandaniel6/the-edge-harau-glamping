import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Edge Harau Glamping — Glamping Mewah di Lembah Harau, Sumatera Barat",
    template: "%s | The Edge Harau Glamping",
  },
  description:
    "Penginapan glamping dengan 17 tenda mewah di kaki tebing Lembah Harau, Lima Puluh Kota, Sumatera Barat. Kamar mandi pribadi, kolam renang, BBQ, api unggun. Reservasi via WhatsApp.",
  keywords: [
    "glamping Lembah Harau",
    "penginapan Lembah Harau",
    "glamping Sumatera Barat",
    "The Edge Harau",
    "penginapan Payakumbuh",
    "glamping Lima Puluh Kota",
  ],
  applicationName: "The Edge Harau Glamping",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "The Edge Harau Glamping",
    url: "/",
    title: "The Edge Harau Glamping — Glamping Mewah di Lembah Harau",
    description: "17 tenda mewah dengan view langsung tebing cadas Lembah Harau. Reservasi via WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Edge Harau Glamping",
    description: "Glamping mewah di kaki tebing Lembah Harau, Sumatera Barat.",
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#2F5D3A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
