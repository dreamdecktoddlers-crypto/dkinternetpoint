"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import GsapReveal from "@/components/shared/GsapReveal";

const certificates = [
  {
    src: "/images/shop/certificate1.png",
    alt: "DK Internet Point Business Certificate 1",
  },
  {
    src: "/images/shop/certificate 2.png",
    alt: "DK Internet Point Business Certificate 2",
  },
  {
    src: "/images/shop/certificate3.png",
    alt: "DK Internet Point Business Certificate 3",
  },
  {
    src: "/images/shop/certificate4.png",
    alt: "DK Internet Point Business Certificate 4",
  },
  {
    src: "/images/shop/certificate5.png",
    alt: "DK Internet Point Business Certificate 5",
  },
];

const total = certificates.length;
// Triple-cloned array for seamless infinite looping without jumps
const slides = [...certificates, ...certificates, ...certificates];

export default function CertificatesSection() {
  // Start in the middle set
  const [trackIndex, setTrackIndex] = useState(total);
  const [useTransition, setUseTransition] = useState(true);

  const isAnimatingRef = useRef(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const viewportRef = useRef(null);
  const [slideWidthPx, setSlideWidthPx] = useState(0);

  const activeIndex = ((trackIndex % total) + total) % total;

  // Measure responsive slide width so translateX is pixel-accurate
  useEffect(() => {
    const measure = () => {
      if (!viewportRef.current) return;
      const vw = viewportRef.current.offsetWidth;
      if (window.innerWidth >= 1024) {
        setSlideWidthPx(vw * 0.44);
      } else if (window.innerWidth >= 768) {
        setSlideWidthPx(vw * 0.56);
      } else {
        setSlideWidthPx(vw * 0.84);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const goTo = useCallback((nextTrackIdx) => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setUseTransition(true);
    setTrackIndex(nextTrackIdx);
  }, []);

  const handlePrev = useCallback(() => {
    goTo(trackIndex - 1);
  }, [goTo, trackIndex]);

  const handleNext = useCallback(() => {
    goTo(trackIndex + 1);
  }, [goTo, trackIndex]);

  // Seamless infinite-loop reset after transition finishes
  const handleTransitionEnd = () => {
    isAnimatingRef.current = false;
    if (trackIndex < total) {
      setUseTransition(false);
      setTrackIndex(trackIndex + total);
    } else if (trackIndex >= total * 2) {
      setUseTransition(false);
      setTrackIndex(trackIndex - total);
    }
  };

  // Fallback unlock in case transitionend doesn't fire (e.g. reduced motion)
  useEffect(() => {
    if (!isAnimatingRef.current) return;
    const timer = setTimeout(() => {
      isAnimatingRef.current = false;
    }, 600);
    return () => clearTimeout(timer);
  }, [trackIndex]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handlePrev, handleNext]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY);
    if (Math.abs(dx) > 40 && Math.abs(dx) > dy) {
      if (dx > 0) handleNext();
      else handlePrev();
    }
  };

  // Center the active slide inside the viewport
  const viewportWidth = viewportRef.current
    ? viewportRef.current.offsetWidth
    : 0;
  const centerOffset =
    viewportWidth > 0 ? (viewportWidth - slideWidthPx) / 2 : 0;
  const translateX = centerOffset - trackIndex * slideWidthPx;

  return (
    <section
      className="bg-[#F8FAFC] border-b border-[#DCE6F2] py-20 overflow-hidden"
      aria-label="Our Certifications and Credentials"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Centered Header */}
        <GsapReveal
          variant="fade-up"
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span
            className="block w-12 h-1 bg-[#F59E0B] mx-auto mb-4 rounded-full"
            aria-hidden="true"
          />
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Our Certifications &amp; Credentials
          </h2>
          <p className="font-sans text-base text-[#475569] mt-3 leading-relaxed">
            Recognizing our commitment to professional service and continuous
            learning.
          </p>
        </GsapReveal>

        {/* Carousel Wrapper */}
        <div className="relative flex items-center">
          {/* Previous Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous certificate"
            className="z-30 w-11 h-11 rounded-full bg-white border border-[#DCE6F2] text-[#0F172A] shadow-sm flex items-center justify-center hover:border-[#0052CC] hover:text-[#0052CC] hover:scale-105 transition-all duration-200 shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Viewport */}
          <div
            ref={viewportRef}
            className="flex-1 overflow-hidden py-4"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              className="flex items-center"
              style={{
                transform: `translate3d(${translateX}px, 0, 0)`,
                transition: useTransition
                  ? "transform 550ms cubic-bezier(0.45, 0, 0.25, 1)"
                  : "none",
              }}
            >
              {slides.map((cert, idx) => {
                const isActive = idx === trackIndex;
                return (
                  <div
                    key={`${cert.src}-${idx}`}
                    style={{
                      width: slideWidthPx ? `${slideWidthPx}px` : "44%",
                    }}
                    className="shrink-0 px-2 sm:px-3"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (!isActive) goTo(idx);
                      }}
                      aria-label={
                        isActive ? cert.alt : `Select ${cert.alt}`
                      }
                      className={`group relative w-full aspect-[4/3] rounded-xl overflow-hidden transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0052CC] ${
                        isActive
                          ? "scale-100 opacity-100 shadow-lg cursor-default"
                          : "scale-90 opacity-50 hover:opacity-75"
                      }`}
                    >
                      <Image
                        src={cert.src}
                        alt={cert.alt}
                        fill
                        sizes="(max-width: 768px) 84vw, 44vw"
                        className="object-contain"
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next certificate"
            className="z-30 w-11 h-11 rounded-full bg-white border border-[#DCE6F2] text-[#0F172A] shadow-sm flex items-center justify-center hover:border-[#0052CC] hover:text-[#0052CC] hover:scale-105 transition-all duration-200 shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Pagination Indicators */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {certificates.map((cert, idx) => (
            <button
              key={cert.src}
              type="button"
              onClick={() => goTo(total + idx)}
              aria-label={`Go to certificate ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-[#0052CC]"
                  : "w-2 bg-[#CBD5E1] hover:bg-[#64748B]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
