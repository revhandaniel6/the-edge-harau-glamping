export default function PageHero({ title, subtitle, eyebrow }: { title: string; subtitle?: string; eyebrow?: string }) {
  return (
    <section className="bg-forest text-white">
      <div className="container-page py-12 sm:py-16">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-widest text-lamp">{eyebrow}</p>}
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-base text-canvas sm:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
