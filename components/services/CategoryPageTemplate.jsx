import Link from "next/link";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/shared/FloatingWhatsApp";
import { getWhatsAppUrl } from "@/lib/config";

export default function CategoryPageTemplate({ category }) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F8FAFC]">
        {/* Hero */}
        <section className="bg-white border-b border-[#DCE6F2] py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#475569] hover:text-[#0052CC] transition-colors mb-5"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Service Categories</span>
            </Link>

            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#0F172A]">
                {category.title} in Bahadurgarh
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#475569] mt-3 leading-relaxed">
                {category.description}
              </p>
              <div className="mt-6">
                <a
                  href={getWhatsAppUrl(category.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0052CC] text-white px-6 py-3 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {category.services.map((service) => (
                <article
                  key={service.name}
                  className="bg-white border border-[#DCE6F2] rounded-sm p-6 flex flex-col justify-between gap-4 hover:border-[#0052CC]/40 hover:shadow-sm transition-all"
                >
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-[#0F172A]">
                      {service.name}
                    </h2>
                    <p className="font-sans text-sm text-[#475569] mt-1.5 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl(service.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#155C45] hover:underline pt-3 border-t border-[#DCE6F2]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
