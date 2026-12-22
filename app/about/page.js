import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, ShieldCheck, Clock } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import ShopExperienceSection from "@/components/home/ShopExperienceSection";
import CertificatesSection from "@/components/shared/CertificatesSection";
import GsapReveal from "@/components/shared/GsapReveal";

export const metadata = {
  title: "About Us — Digital Service Centre in Bahadurgarh",
  description:
    "Meet Keasar Gautam and DK Internet Point in Sainik Nagar, Bahadurgarh — your trusted local cyber cafe for government forms, printing, travel, and laptop care.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us — DK Internet Point, Bahadurgarh",
    description:
      "Meet Keasar Gautam and DK Internet Point in Sainik Nagar, Bahadurgarh — your trusted local cyber cafe for government forms, printing, travel, and laptop care.",
    url: "https://dkinternetpoint.com/about",
  },
};

const standards = [
  {
    icon: CheckCircle2,
    title: "Detail-First Filing",
    description:
      "Government forms and ticket bookings leave no room for typos. We double-check every name, Aadhaar detail, and date with you before submission.",
  },
  {
    icon: ShieldCheck,
    title: "Strict Data Privacy",
    description:
      "Documents scanned for PAN, Passport, or Banking services are used strictly for your application and cleared after handover.",
  },
  {
    icon: Clock,
    title: "Prompt Turnaround",
    description:
      "High-speed fibre internet, commercial colour printers, and biometric terminals mean less waiting and faster completion.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* About Owner & Business Section */}
        <section className="bg-white border-b border-[#DCE6F2] py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Owner Photo */}
              <GsapReveal variant="clip-reveal" className="lg:col-span-5">
                <figure className="bg-[#EFF6FF] border border-[#DCE6F2]  rounded-sm">
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-xs bg-white">
                    <Image
                      src="/images/shop/Untitled.png"
                      alt="Keasar Gautam — Owner of DK Internet Point"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>
                </figure>
              </GsapReveal>

              {/* Business Introduction */}
              <GsapReveal
                variant="fade-right"
                className="lg:col-span-7 flex flex-col gap-5"
              >
                <div className="flex items-center gap-2">
                  <span className="w-6 h-px bg-[#835500]" aria-hidden="true" />
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#835500]">
                    ABOUT DK INTERNET POINT
                  </span>
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] lg:leading-[48px] font-bold tracking-[-0.02em] text-[#0F172A]">
                  Making everyday digital &amp; civic work effortless for our
                  neighbourhood.
                </h1>

                <p className="font-sans text-base text-[#475569] leading-relaxed">
                  Led by{" "}
                  <strong className="text-[#0F172A]">Keasar Gautam</strong>, DK
                  Internet Point is a dedicated local digital service centre and
                  computer cafe in Sainik Nagar, Bahadurgarh. We help students,
                  families, and working professionals complete government online
                  forms, printing &amp; lamination, train and flight bookings,
                  money transfers, and laptop repair &amp; sales.
                </p>

                <p className="font-sans text-base text-[#475569] leading-relaxed">
                  Our commitment is simple: clear communication, careful
                  document verification, and practical in-person support so you
                  never have to struggle with confusing online portals alone.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/services/government"
                    className="inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white px-6 py-3 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] transition-colors duration-150"
                  >
                    <span>Browse All Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-white text-[#0F172A] border border-[#C1C7D2] px-6 py-3 rounded-sm font-sans text-sm font-semibold hover:bg-[#EFF6FF] transition-colors duration-150"
                  >
                    <span>Visit Our Centre</span>
                  </Link>
                </div>
              </GsapReveal>
            </div>
          </div>
        </section>

        {/* Philosophy & Standards */}
        <section className="bg-[#EFF6FF] border-b border-[#DCE6F2] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
                  OUR STANDARDS
                </span>
                <h2 className="font-heading text-3xl font-bold text-[#0052CC]">
                  Why residents, students, and families trust our desk.
                </h2>
              </div>

              <GsapReveal
                variant="fade-up"
                stagger={0.08}
                className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {standards.map((item) => {
                  const Icon = item.icon;
                  return (
                    <article
                      key={item.title}
                      className="bg-white border border-[#DCE6F2] rounded-sm p-6 flex flex-col gap-2"
                    >
                      <Icon
                        className="w-6 h-6 text-[#0052CC]"
                        aria-hidden="true"
                      />
                      <h3 className="font-heading text-lg font-semibold text-[#0F172A] mt-1">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm text-[#475569] leading-relaxed">
                        {item.description}
                      </p>
                    </article>
                  );
                })}
              </GsapReveal>
            </div>
          </div>
        </section>

        {/* Real Shop Photos */}
        <ShopExperienceSection />

        {/* Certificates & Credentials */}
        <CertificatesSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
