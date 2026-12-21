"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import GsapReveal from "@/components/shared/GsapReveal";

const shopPhotos = [
  {
    src: "/images/shop/2.png",
    alt: "DK Internet Point shop interior and customer service counter",
    caption: "Customer Service Counter & Workstations",
  },
  {
    src: "/images/shop/3.png",
    alt: "DK Internet Point digital service desk and equipment",
    caption: "Digital Service & Documentation Desk",
  },
  {
    src: "/images/shop/4.png",
    alt: "DK Internet Point shop view",
    caption: "DK Internet Point — Bahadurgarh",
  },
];

export default function ShopExperienceSection() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const handlePrev = () =>
    setLightboxIdx((prev) => (prev === 0 ? shopPhotos.length - 1 : prev - 1));
  const handleNext = () =>
    setLightboxIdx((prev) => (prev === shopPhotos.length - 1 ? 0 : prev + 1));

  return (
    <section className="bg-white border-b border-[#DCE6F2] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <GsapReveal variant="fade-up" className="max-w-2xl mb-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-6 h-px bg-[#835500]" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#835500]">
              REAL SHOP EXPERIENCE
            </span>
          </div>
          <h2 className="font-heading text-3xl lg:text-4xl font-bold text-[#0F172A]">
            Take a Look Inside DK Internet Point
          </h2>
          <p className="font-sans text-base text-[#475569] mt-2 leading-relaxed">
            Visit our local centre in Sainik Nagar, Bahadurgarh for reliable
            in-person assistance with your everyday digital work.
          </p>
        </GsapReveal>

        {/* Asymmetrical Grid */}
        <GsapReveal
          variant="fade-up"
          stagger={0.08}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          {/* Large Featured Photo */}
          <button
            type="button"
            onClick={() => setLightboxIdx(0)}
            className="lg:col-span-7 group relative aspect-[4/3] lg:aspect-auto lg:h-[420px] rounded-lg overflow-hidden border border-[#DCE6F2] bg-[#0F172A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
          >
            <Image
              src={shopPhotos[0].src}
              alt={shopPhotos[0].alt}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <span className="font-sans text-sm font-medium">
                {shopPhotos[0].caption}
              </span>
              <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center">
                <Expand className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Supporting Photos */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {shopPhotos.slice(1).map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx + 1)}
                className="group relative h-[200px] rounded-lg overflow-hidden border border-[#DCE6F2] bg-[#0F172A] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="font-sans text-xs sm:text-sm font-medium">
                    {photo.caption}
                  </span>
                  <span className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </GsapReveal>
      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#0F172A]/75 text-white flex items-center justify-center hover:bg-[#0F172A]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full h-[65vh] bg-[#0F172A]">
              <Image
                src={shopPhotos[lightboxIdx].src}
                alt={shopPhotos[lightboxIdx].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="px-5 py-3.5 bg-white border-t border-[#DCE6F2] flex items-center justify-between">
              <span className="font-sans text-sm font-medium text-[#0F172A]">
                {shopPhotos[lightboxIdx].caption}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photo"
                  className="p-2 rounded-sm border border-[#DCE6F2] text-[#0F172A] hover:border-[#0052CC]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photo"
                  className="p-2 rounded-sm border border-[#DCE6F2] text-[#0F172A] hover:border-[#0052CC]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
