import Link from "next/link";
import { MessageCircle, Clock, Zap, ArrowRight } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export default function WhatsAppSupportSection() {
  return (
    <section className="bg-white border-t border-[#DCE6F2]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="w-full max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-center gap-6">
            <div className="flex items-center justify-center gap-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-[#0F172A] shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0052CC]">
                Direct WhatsApp Desk
              </span>
            </div>

            <h2 className="font-heading text-3xl lg:text-[44px] lg:leading-[50px] font-bold tracking-[-0.02em] text-[#0052CC]">
              Need Help? We&rsquo;re Just a Message Away!
            </h2>

            <p className="font-sans text-lg text-[#475569] max-w-2xl leading-relaxed">
              Have questions about our services, government forms,
              documentation, or online applications? Contact our team directly
              on WhatsApp.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 w-full text-left">
              <div className="bg-[#EFF6FF] border border-[#DCE6F2] rounded-sm p-4 flex items-start gap-4">
                <Clock
                  className="w-5 h-5 text-[#0052CC] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0052CC]">
                    Shop Working Hours
                  </span>
                  <span className="font-sans text-sm text-[#0F172A]">
                    {siteConfig.hours[0].day}: {siteConfig.hours[0].time}
                  </span>
                  {siteConfig.hours[1] && (
                    <span className="font-sans text-xs text-[#475569]">
                      {siteConfig.hours[1].day}: {siteConfig.hours[1].time}
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-[#EFF6FF] border border-[#DCE6F2] rounded-sm p-4 flex items-start gap-4">
                <Zap
                  className="w-5 h-5 text-[#0052CC] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-0.5">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0052CC]">
                    Expected Response Time
                  </span>
                  <span className="font-sans text-sm text-[#0F172A]">
                    {siteConfig.expectedResponseTime}
                  </span>
                  <span className="font-sans text-xs text-[#475569]">
                    During shop hours
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
              <a
                href={getWhatsAppUrl(
                  "Hello DK Internet Point, I have a question about your services and documentation.",
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#155C45] text-white px-8 py-3.5 rounded-sm font-sans text-sm font-semibold hover:opacity-95 transition-opacity duration-150"
              >
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#25D366] text-[#0F172A] shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span>Chat with Us on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-[#DCE6F2] bg-white text-[#0F172A] px-6 py-3.5 rounded-sm font-sans text-sm font-semibold hover:border-[#0052CC] hover:text-[#0052CC] transition-colors duration-150"
              >
                <span>Visit Centre Details</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
