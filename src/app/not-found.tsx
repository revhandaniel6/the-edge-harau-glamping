import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-wood">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-forest-dark">Halaman tidak ditemukan</h1>
      <p className="mt-3 max-w-md text-stone-700">Mungkin halaman sudah dipindahkan. Silakan kembali ke beranda.</p>
      <Link href="/" className="btn-primary mt-6">Kembali ke Beranda</Link>
    </main>
  );
}
