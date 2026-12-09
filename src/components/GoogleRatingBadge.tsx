import { StarIcon } from "./Icons";

/** Badge rating faktual dari Google Maps — selalu ditautkan ke sumbernya. */
export default function GoogleRatingBadge({
  rating,
  count,
  href,
  dark = false,
}: {
  rating: number;
  count: number;
  href: string;
  dark?: boolean;
}) {
  if (!rating || !count) return null;
  const ratingText = rating.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${
        dark ? "bg-black/40 text-white hover:bg-black/55" : "bg-white text-ink shadow-sm hover:bg-canvas"
      }`}
    >
      <StarIcon className="h-4 w-4 text-lamp" />
      <span>
        {ratingText}/5 dari {count.toLocaleString("id-ID")} ulasan di Google Maps
      </span>
      <span className="sr-only">(buka di tab baru)</span>
    </a>
  );
}
