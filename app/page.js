import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import HeroSection from "@/components/home/HeroSection";
import ServiceDesksOverview from "@/components/home/ServiceDesksOverview";
import DeepBlueProcessBand from "@/components/home/DeepBlueProcessBand";
import LocalTrustSection from "@/components/home/LocalTrustSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FacebookUpdatesSection from "@/components/home/FacebookUpdatesSection";
import WhatsAppSupportSection from "@/components/home/WhatsAppSupportSection";
import ShopExperienceSection from "@/components/home/ShopExperienceSection";
import CertificatesSection from "@/components/shared/CertificatesSection";

export const metadata = {
  title: "DK Internet Point — Everyday Digital Services",
  description:
    "From government applications and document printing to travel bookings and digital payments, DK Internet Point makes your everyday digital work simpler.",
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <div className="relative z-10 bg-white shadow-[0_-12px_40px_rgba(15,23,42,0.18)]">
          <ServiceDesksOverview />
          <DeepBlueProcessBand />
          <LocalTrustSection />
          <StatsSection />
          <ShopExperienceSection />
          <CertificatesSection />
          {/* <TestimonialsSection /> */}
          {/* <FacebookUpdatesSection /> */}
          <WhatsAppSupportSection />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
