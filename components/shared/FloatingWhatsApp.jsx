import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/config";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl(
        "Hello DK Internet Point, I would like to enquire about your services."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DK Internet Point on WhatsApp"
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 bg-[#155C45] text-white pl-3 pr-4 py-2.5 rounded-full border border-[#25D366] shadow-lg hover:-translate-y-0.5 transition-transform duration-150"
    >
      <span className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-[#0F172A] shrink-0">
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
      </span>
      <span className="font-sans text-sm font-semibold">WhatsApp Us</span>
    </a>
  );
}
