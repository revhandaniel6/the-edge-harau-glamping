import { ImageResponse } from "next/og";

// Gambar Open Graph dibuat otomatis (PNG) saat dibuka — tidak perlu file gambar biner di repo.
export const alt = "The Edge Harau Glamping — Glamping mewah di Lembah Harau, Sumatera Barat";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "64px",
          background: "linear-gradient(160deg, #2F5D3A 0%, #1f4128 60%, #8B5E3C 100%)",
          color: "#F6F0E4",
          position: "relative",
        }}
      >
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <path d="M0 360 L180 120 L330 300 L470 90 L640 330 L800 140 L960 310 L1200 110 L1200 630 L0 630 Z" fill="#1a3622" opacity="0.7" />
          <path d="M760 520 L880 330 L1000 520 Z" fill="#E8DCC4" />
          <path d="M880 330 L880 520" stroke="#8B5E3C" strokeWidth="6" />
          <circle cx="1080" cy="120" r="34" fill="#F2B544" />
        </svg>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#F2B544", textTransform: "uppercase" }}>
          Lembah Harau · Sumatera Barat
        </div>
        <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 12 }}>The Edge Harau Glamping</div>
        <div style={{ display: "flex", fontSize: 34, marginTop: 12, color: "#E8DCC4" }}>
          17 tenda mewah dengan view tebing cadas ±150 m
        </div>
      </div>
    ),
    size
  );
}
