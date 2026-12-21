"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import GsapReveal from "@/components/shared/GsapReveal";

const desks = [
  {
    count: "9 SERVICES",
    title: "Government",
    href: "/services#government",
    image: "/images/customer-assistance.jpg",
  },
  {
    count: "3 SERVICES",
    title: "Travel",
    href: "/services#travel",
    image: "/images/hero-centre.jpg",
  },
  {
    count: "6 SERVICES",
    title: "Printing",
    href: "/services#printing",
    image: "/images/printing-service.jpg",
  },
  {
    count: "5 SERVICES",
    title: "Banking",
    href: "/services#banking",
    image: "/images/document-lamination.jpg",
  },
  {
    count: "2 SERVICES",
    title: "Laptops",
    href: "/services#laptops",
    image: "/images/hero-centre.jpg",
  },
];

export default function ServiceDesksOverview() {
  return (
    <section className="bg-[#EFF6FF] border-b border-[#DCE6F2] py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Centered Header */}
        <GsapReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-px bg-[#0052CC]/40" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#835500]">
              Explore Our Services
            </span>
            <span className="w-8 h-px bg-[#0052CC]/40" aria-hidden="true" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] lg:leading-[50px] font-bold tracking-[-0.02em] text-[#0F172A]">
            Everything Essential, Under One Roof
          </h2>

          <p className="font-sans text-base text-[#475569] mt-3 leading-relaxed">
            From government applications and travel bookings to high-speed
            printing, banking, and laptop repair &amp; sales.
          </p>
        </GsapReveal>

        {/* 5-Column Portrait Photo Cards */}
        <GsapReveal
          variant="fade-up"
          stagger={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {desks.map((desk) => (
            <Link
              key={desk.title}
              href={desk.href}
              className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-[#0F172A] border border-[#DCE6F2] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
            >
              <Image
                src={desk.image}
                alt={desk.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#003B99]/95 via-[#0F172A]/40 to-transparent transition-opacity duration-300"
                aria-hidden="true"
              />

              {/* Card Content */}
              <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                <div>
                  <span className="block font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FDE68A] mb-1">
                    {desk.count}
                  </span>
                  <h3 className="font-heading text-xl font-bold text-white leading-tight">
                    {desk.title}
                  </h3>
                  <span
                    className="block w-7 h-0.5 bg-[#F59E0B] mt-2.5 transition-all duration-300 group-hover:w-12"
                    aria-hidden="true"
                  />
                </div>

                <span className="w-9 h-9 rounded-full border border-white/40 text-white flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-[#F59E0B] group-hover:border-[#F59E0B] group-hover:text-[#0F172A]">
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </GsapReveal>
      </div>
    </section>
  );
}
