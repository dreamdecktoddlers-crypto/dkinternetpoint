import Link from "next/link";
import { ArrowLeft, CheckCircle2, FileCheck2, MessageCircle, HelpCircle } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CtaSection from "@/components/shared/CtaSection";
import ServiceIcon from "@/components/shared/ServiceIcon";
import { getWhatsAppUrl } from "@/lib/config";

export default function ServiceDetailTemplate({ service }) {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#F8F7F2] border-b border-[#E7E8E5] py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#737B85] hover:text-[#142B49] transition-colors mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Back to All Services
            </Link>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-md bg-[#142B49] text-[#E89A45] flex items-center justify-center shrink-0 mt-1">
                <ServiceIcon name={service.icon} className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#E89A45] mb-1.5">
                  {service.category}
                </p>
                <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#142B49] leading-tight">
                  {service.title}
                </h1>
                <p className="mt-3 text-base sm:text-lg text-[#737B85] leading-relaxed max-w-3xl">
                  {service.intro}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E89A45] text-[#102239] font-medium text-sm hover:bg-[#d98b36] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white border border-[#E7E8E5] text-[#142B49] font-medium text-sm hover:border-[#142B49] transition-colors"
              >
                Visit or Contact Us
              </Link>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="bg-white py-12 sm:py-16 border-b border-[#E7E8E5]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Overview */}
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#142B49] mb-3">
                Service Overview
              </h2>
              <p className="text-base text-[#252B33] leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Assistance & Documents Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F8F7F2] rounded-lg p-6 border border-[#E7E8E5]">
                <h2 className="font-heading text-lg font-bold text-[#142B49] mb-4">
                  Available Assistance
                </h2>
                <ul className="space-y-3">
                  {service.assistance.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#252B33]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#E89A45] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#F8F7F2] rounded-lg p-6 border border-[#E7E8E5]">
                <h2 className="font-heading text-lg font-bold text-[#142B49] mb-4">
                  Documents Typically Needed
                </h2>
                <ul className="space-y-3">
                  {service.documents.map((doc) => (
                    <li key={doc} className="flex items-start gap-2.5 text-sm text-[#252B33]">
                      <FileCheck2
                        className="w-4 h-4 text-[#142B49] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Process */}
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#142B49] mb-6">
                Application &amp; Service Process
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {service.process.map((item) => (
                  <div
                    key={item.step}
                    className="rounded-lg p-5 border border-[#E7E8E5] bg-[#F8F7F2]"
                  >
                    <span className="font-heading text-2xl font-bold text-[#E89A45]">
                      {item.step}
                    </span>
                    <h3 className="font-heading font-semibold text-base text-[#142B49] mt-2 mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#737B85] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs */}
            {service.faqs && service.faqs.length > 0 && (
              <div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#142B49] mb-5">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {service.faqs.map((faq) => (
                    <div
                      key={faq.q}
                      className="rounded-lg p-5 border border-[#E7E8E5] bg-white"
                    >
                      <h3 className="font-heading font-semibold text-base text-[#142B49] flex items-start gap-2">
                        <HelpCircle
                          className="w-4 h-4 text-[#E89A45] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{faq.q}</span>
                      </h3>
                      <p className="text-sm text-[#737B85] mt-2 pl-6 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <CtaSection
          heading={`Need Assistance with ${service.title}?`}
          description="Message us on WhatsApp or call DK Internet Point for quick guidance on documents and next steps."
          whatsappMessage={service.whatsappMessage}
        />
      </main>
      <Footer />
    </>
  );
}
