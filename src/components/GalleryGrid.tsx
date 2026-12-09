"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type Img = { id: string; title: string; alt: string; imageUrl: string; category: string };

export default function GalleryGrid({ images }: { images: Img[] }) {
  const [filter, setFilter] = useState("Semua");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = useMemo(() => ["Semua", ...Array.from(new Set(images.map((i) => i.category)))], [images]);
  const shown = filter === "Semua" ? images : images.filter((i) => i.category === filter);

  const close = useCallback(() => {
    dialogRef.current?.close();
    setActive(null);
  }, []);

  useEffect(() => {
    if (active !== null) dialogRef.current?.showModal();
  }, [active]);

  const move = (step: number) => {
    if (active === null) return;
    setActive((active + step + shown.length) % shown.length);
  };

  const current = active !== null ? shown[active] : null;

  return (
    <>
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter galeri">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
              filter === c ? "border-forest bg-forest text-white" : "border-stone-300 bg-white hover:border-forest"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {shown.map((img, i) => (
          <li key={img.id}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group block w-full overflow-hidden rounded-2xl bg-canvas text-left"
              aria-label={`Perbesar foto: ${img.title}`}
            >
              <img
                src={img.imageUrl}
                alt={img.alt}
                loading="lazy"
                width={600}
                height={450}
                className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="block px-3 py-2 text-sm font-medium text-ink">{img.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="m-auto w-[min(92vw,960px)] rounded-2xl bg-ink p-0 text-white backdrop:bg-black/80"
        aria-label={current?.title ?? "Foto"}
      >
        {current && (
          <figure>
            <img src={current.imageUrl} alt={current.alt} className="max-h-[75vh] w-full object-contain" />
            <figcaption className="flex items-center justify-between gap-2 p-3 text-sm">
              <span>{current.title}</span>
              <span className="flex gap-2">
                <button type="button" onClick={() => move(-1)} className="btn border border-white/40 px-3" aria-label="Foto sebelumnya">
                  ‹
                </button>
                <button type="button" onClick={() => move(1)} className="btn border border-white/40 px-3" aria-label="Foto berikutnya">
                  ›
                </button>
                <button type="button" onClick={close} className="btn bg-white px-4 text-ink" aria-label="Tutup">
                  Tutup
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
