"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <h1 className="font-display text-3xl font-bold text-forest-dark">Terjadi kesalahan</h1>
      <p className="mt-3 max-w-md text-stone-700">Maaf, halaman gagal dimuat. Coba lagi, atau hubungi kami via WhatsApp.</p>
      <button type="button" onClick={reset} className="btn-primary mt-6">Coba lagi</button>
    </main>
  );
}
