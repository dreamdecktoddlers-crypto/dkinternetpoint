import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import GsapReveal from "@/components/shared/GsapReveal";

export default function LocalTrustSection() {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <GsapReveal
            variant="fade-left"
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
                BUILT FOR EVERYDAY RELIABILITY
              </span>
              <h2 className="font-heading text-3xl lg:text-[44px] lg:leading-[50px] font-bold tracking-[-0.02em] text-[#0052CC]">
                A neighbourhood centre you can count on.
              </h2>
              <p className="font-sans text-base text-[#475569] leading-relaxed">
                Whether it is an urgent train ticket, a scholarship form
                deadline, or a crisp set of passport photographs, DK Internet
                Point combines modern digital infrastructure with patient,
                face-to-face service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#EFF6FF] border border-[#DCE6F2] rounded-sm p-6 flex flex-col gap-1">
                <span className="font-heading text-lg font-semibold text-[#0F172A]">
                  Transparent Fees
                </span>
                <span className="font-sans text-sm text-[#475569]">
                  Clear upfront service charges with printed payment receipts.
                </span>
              </div>
              <div className="bg-[#EFF6FF] border border-[#DCE6F2] rounded-sm p-6 flex flex-col gap-1">
                <span className="font-heading text-lg font-semibold text-[#0F172A]">
                  Document Privacy
                </span>
                <span className="font-sans text-sm text-[#475569]">
                  Your scanned IDs and personal forms are handled securely and
                  never shared.
                </span>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#0052CC] hover:text-[#003B99] transition-colors duration-150"
              >
                <span>Read more about our centre</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </GsapReveal>

          <GsapReveal variant="clip-reveal" className="lg:col-span-6">
            <figure className="bg-white border border-[#DCE6F2] p-2 rounded-sm">
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xs">
                <Image
                  src="/images/shop/customerunderstanding.png"
                  alt="Customer receiving assisted digital form support at DK Internet Point"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </figure>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}
