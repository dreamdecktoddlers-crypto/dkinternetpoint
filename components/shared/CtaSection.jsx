import { Phone, MessageCircle } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export default function CtaSection({
  heading = "Need Help With an Online Service?",
  description = "Get in touch with DK Internet Point for quick assistance.",
  whatsappMessage,
}) {
  return (
    <section className="bg-[#101F33] py-16 sm:py-22 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D98D4C] mb-3">
              Quick Assistance
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
              {heading}
            </h2>
            <p className="mt-3 text-base text-white/75 leading-relaxed">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={getWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#D98D4C] text-[#101F33] font-bold text-sm tracking-wide hover:bg-[#c87d3d] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-white/5 border border-white/30 text-white font-semibold text-sm tracking-wide hover:bg-white/15 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D98D4C]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
