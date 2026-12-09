import { waLink } from "@/lib/format";
import { WhatsAppIcon } from "./Icons";

export default function FloatingWhatsApp({ phone, name }: { phone: string; name: string }) {
  const message = `Halo ${name}, saya ingin bertanya tentang reservasi tenda.`;
  return (
    <a
      href={waLink(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp untuk reservasi"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2 rounded-full bg-[#1f7a43] px-4 text-white shadow-lg ring-4 ring-white/60 transition hover:bg-[#17633a] sm:px-5"
    >
      <WhatsAppIcon className="h-6 w-6" />
      <span className="hidden text-sm font-semibold sm:inline">Chat WhatsApp</span>
    </a>
  );
}
