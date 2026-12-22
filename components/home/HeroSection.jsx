"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const headlineWords = [
  "EVERYDAY",
  "DIGITAL",
  "SERVICES.",
  "ALL",
  "IN",
  "ONE",
  "PLACE.",
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const underlineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (videoRef.current) {
        gsap.fromTo(
          videoRef.current,
          { opacity: 0.4, scale: 1.08 },
          { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" },
        );

        if (window.innerWidth >= 1024) {
          gsap.to(videoRef.current, {
            yPercent: 12,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      gsap.fromTo(
        ".hero-word",
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
          delay: 0.1,
        },
      );

      if (underlineRef.current) {
        gsap.fromTo(
          underlineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.6,
            ease: "power2.out",
            delay: 0.45,
            transformOrigin: "left center",
          },
        );
      }

      gsap.fromTo(
        ".hero-fade-item",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.1,
          ease: "power2.out",
          delay: 0.35,
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="sticky top-0 z-0 overflow-hidden bg-[#0F172A]"
    >
      {/* Full-Width Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-centre.jpg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/dk-internet-point-hero-10s.mp4" type="video/mp4" />
      </video>

      {/* Subtle Gradient Overlay — keeps left text readable while letting video shine */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/75 via-[#0F172A]/35 to-transparent"
        aria-hidden="true"
      />

      {/* Subtle Decorative Background Accents */}
      <div
        className="hidden lg:block absolute top-16 right-16 w-40 h-40 rounded-full border border-[#F59E0B]/20 pointer-events-none animate-float-gentle"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute bottom-20 right-36 w-20 h-20 border border-white/15 pointer-events-none"
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28 lg:py-32">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="flex items-center gap-3 hero-fade-item">
            <span className="w-8 h-px bg-[#F59E0B]" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-[#FDE68A]">
              YOUR LOCAL DIGITAL SERVICE PARTNER
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl lg:text-[56px] lg:leading-[62px] font-extrabold tracking-[-0.025em] text-white flex flex-wrap gap-x-3 gap-y-1">
            {headlineWords.map((word, idx) => (
              <span key={idx} className="hero-word inline-block">
                {word}
              </span>
            ))}
          </h1>

          <span
            ref={underlineRef}
            className="w-16 h-0.5 bg-[#F59E0B] block"
            aria-hidden="true"
          />

          <p className="hero-fade-item font-sans text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
            From government applications and document printing to travel
            bookings, laptop services, and digital payments, DK Internet Point
            makes your everyday digital work simpler.
          </p>

          <div className="hero-fade-item flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/services/government"
              className="group inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white px-7 py-3.5 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] transition-all duration-150"
            >
              <span>Explore All Services</span>
              <ArrowRight
                className="w-4 h-4 text-[#F59E0B] transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-xs text-white border border-white/30 px-7 py-3.5 rounded-sm font-sans text-sm font-semibold hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white transition-colors duration-150"
            >
              <span>Visit Our Centre</span>
            </Link>
          </div>

          {/* Key Facts Strip */}
          <div className="hero-fade-item grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-white/15">
            <div className="flex flex-col gap-1">
              <span className="font-heading text-xl sm:text-2xl font-bold text-white tabular-nums">
                23+
              </span>
              <span className="font-sans text-xs sm:text-sm text-white/75">
                Citizen &amp; Utility Services
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-xl sm:text-2xl font-bold text-white tabular-nums">
                Same Day
              </span>
              <span className="font-sans text-xs sm:text-sm text-white/75">
                Print, Scan &amp; Lamination
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-heading text-xl sm:text-2xl font-bold text-white tabular-nums">
                Everyday
              </span>
              <span className="font-sans text-xs sm:text-sm text-white/75">
                9:00 AM to 9:00 PM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
