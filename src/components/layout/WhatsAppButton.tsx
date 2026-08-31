import { MessageCircle } from "lucide-react";
import { CONTACT, WHATSAPP_MESSAGE } from "../../data/constants";

export default function WhatsAppButton() {
  const href = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] py-3.5 pl-3.5 pr-3.5 text-white shadow-[0_8px_30px_-6px_rgba(37,211,102,0.6)] transition-all duration-300 hover:pr-5 sm:bottom-8 sm:right-8"
    >
      <MessageCircle size={22} className="fill-white/15" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[140px]">
        Chat on WhatsApp
      </span>
    </a>
  );
}
