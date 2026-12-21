import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import ServicesDirectory from "@/components/services/ServicesDirectory";

export const metadata = {
  title: "Services — Online Forms, Printing & Ticket Booking in Bahadurgarh",
  description:
    "Explore 25+ digital services at DK Internet Point, Bahadurgarh: PAN card, Aadhaar assistance, government forms, printing, lamination, train & flight tickets, money transfer, and laptop repair.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Services — DK Internet Point, Bahadurgarh",
    description:
      "Explore 25+ digital services at DK Internet Point, Bahadurgarh: PAN card, Aadhaar assistance, government forms, printing, lamination, train & flight tickets, money transfer, and laptop repair.",
    url: "https://dkinternetpoint.com/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <ServicesDirectory />

        {/* Bottom Callout */}
        <section className="bg-[#003B99] text-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h2 className="font-heading text-2xl font-bold text-white">
                Not sure which documents to bring?
              </h2>
              <p className="font-sans text-base text-white/80">
                Send us a quick WhatsApp message and we will reply with the
                exact checklist.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#F59E0B] text-[#0F172A] px-6 py-3 rounded-sm font-sans text-sm font-semibold hover:opacity-90 transition-opacity duration-150 shrink-0"
            >
              <span>Ask Before You Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
