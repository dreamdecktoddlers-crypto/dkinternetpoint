"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import FadeUpSection from "@/components/shared/FadeUpSection";

const testimonials = [
  {
    name: "Amit Verma",
    role: "Working Professional",
    source: "Google Review",
    initials: "AV",
    quote:
      '"Got my PAN card correction and passport renewal form submitted without any errors. They checked every document before uploading and gave me the receipt right away."',
  },
  {
    name: "Priya Nair",
    role: "Postgraduate Student",
    source: "Justdial",
    initials: "PN",
    quote:
      '"Very helpful for university admission forms, colour printouts, and passport photos. I always message them on WhatsApp first to confirm what documents to bring."',
  },
  {
    name: "Suresh Patel",
    role: "Senior Citizen",
    source: "Local Resident",
    initials: "SP",
    quote:
      '"I rely on DK Internet Point for train tickets, electricity bill payments, and document lamination. Polite staff, transparent charges, and zero waiting hassle."',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));

  return (
    <section className="bg-white border-b border-[#DCE6F2]">
      <FadeUpSection className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#835500]">
              CUSTOMER REVIEWS
            </span>
            <h2 className="font-heading text-3xl font-bold text-[#0052CC]">
              What our neighbours say about visiting DK Internet Point.
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-sans text-sm text-[#475569]">
              Sample local feedback
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="p-2 rounded-sm border border-[#DCE6F2] text-[#0F172A] hover:border-[#0052CC] hover:text-[#0052CC] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="p-2 rounded-sm border border-[#DCE6F2] text-[#0F172A] hover:border-[#0052CC] hover:text-[#0052CC] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <article
                key={item.name}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer bg-white rounded-sm p-8 flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${
                  isHighlighted
                    ? "border-2 border-[#0052CC] shadow-sm"
                    : "border border-[#DCE6F2]"
                }`}
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-[#F59E0B]"
                      aria-label="5 out of 5 stars"
                    >
                      {[...Array(5)].map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.08em] text-[#475569]">
                      {item.source}
                    </span>
                  </div>
                  <p className="font-sans text-base text-[#0F172A] leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#DCE6F2] flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-[#EFF6FF] border border-[#DCE6F2] flex items-center justify-center font-heading font-bold text-sm text-[#0052CC] shrink-0">
                    {item.initials}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-heading text-sm font-semibold text-[#0F172A]">
                      {item.name}
                    </span>
                    <span className="font-sans text-sm text-[#475569]">
                      {item.role}
                    </span>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      </FadeUpSection>
    </section>
  );
}
