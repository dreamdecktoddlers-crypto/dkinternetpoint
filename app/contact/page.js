import { MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export const metadata = {
  title: "Contact Us — Sainik Nagar, Bahadurgarh",
  description:
    "Visit DK Internet Point in Sainik Nagar, Bahadurgarh (124507) or call +91 93157 47576. Open everyday 9:00 AM – 9:00 PM for digital services, printing, and bookings.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us — DK Internet Point, Bahadurgarh",
    description:
      "Visit DK Internet Point in Sainik Nagar, Bahadurgarh (124507) or call +91 93157 47576. Open everyday 9:00 AM – 9:00 PM.",
    url: "https://dkinternetpoint.com/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="bg-white border-b border-[#DCE6F2]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-px bg-[#835500]" aria-hidden="true" />
                    <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
                      VISIT OR MESSAGE US
                    </span>
                  </div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0F172A]">
                    Get in touch with DK Internet Point.
                  </h1>
                  <p className="font-sans text-sm text-[#475569] leading-relaxed">
                    Walk in during working hours or send a quick enquiry to
                    confirm required documents or ticket availability.
                  </p>
                </div>

                <div className="bg-[#EFF6FF] border border-[#DCE6F2] rounded-sm p-5 flex flex-col gap-3.5">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#0052CC] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-heading text-sm font-semibold text-[#0F172A]">
                        Centre Address
                      </span>
                      <span className="font-sans text-sm text-[#475569]">
                        {siteConfig.address.full}
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-[#C1C7D2] pt-3 flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#0052CC] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-heading text-sm font-semibold text-[#0F172A]">
                        Opening Hours
                      </span>
                      <span className="font-sans text-sm text-[#475569]">
                        {siteConfig.hours[0].day}: {siteConfig.hours[0].time}
                      </span>
                      {siteConfig.hours[1] && (
                        <span className="font-sans text-xs text-[#475569]">
                          {siteConfig.hours[1].day}: {siteConfig.hours[1].time}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[#C1C7D2] pt-3 flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#0052CC] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-heading text-sm font-semibold text-[#0F172A]">
                        Phone &amp; Email
                      </span>
                      <a
                        href={siteConfig.phoneHref}
                        className="font-sans text-sm text-[#475569] hover:text-[#0052CC] tabular-nums transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="font-sans text-xs text-[#475569] hover:text-[#0052CC] transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-[#C1C7D2] pt-3">
                    <a
                      href={getWhatsAppUrl(
                        "Hello DK Internet Point, I would like to enquire about your services."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#155C45] text-white px-5 py-2.5 rounded-sm font-sans text-sm font-semibold hover:opacity-95 transition-opacity w-full"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat with Us on WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Google Maps Location */}
                <div className="bg-white border border-[#DCE6F2] rounded-sm overflow-hidden">
                  <iframe
                    title="DK Internet Point, Sanik Vihar, Sainik Nagar, Bahadurgarh, Haryana 124507"
                    src={siteConfig.address.mapEmbedUrl}
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              {/* Right Column — Sticky while scrolling on Desktop */}
              <div className="lg:col-span-7 lg:sticky lg:top-24">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
