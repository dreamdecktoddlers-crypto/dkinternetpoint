import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-[#003B99] text-white border-t border-[#0052CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#0052CC]">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="bg-white inline-block p-2 rounded-sm self-start">
              <Image
                src="/images/dk-logo.jpg"
                alt="DK Internet Point — Computer & Online Service Point"
                width={170}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="font-sans text-sm text-white/80 max-w-sm leading-relaxed">
              Your local digital service centre and computer cafe for government
              applications, travel bookings, high-speed printing, and everyday
              banking.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#FFDDB4]">
              Navigation
            </span>
            <Link href="/" className="font-sans text-sm text-white/90 hover:text-white">
              Home
            </Link>
            <Link href="/about" className="font-sans text-sm text-white/90 hover:text-white">
              About Us
            </Link>
            <Link href="/services" className="font-sans text-sm text-white/90 hover:text-white">
              Services
            </Link>
            <Link href="/contact" className="font-sans text-sm text-white/90 hover:text-white">
              Contact
            </Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#FFDDB4]">
              Service Desks
            </span>
            <Link href="/services/government" className="font-sans text-sm text-white/90 hover:text-white">
              Government
            </Link>
            <Link href="/services/travel" className="font-sans text-sm text-white/90 hover:text-white">
              Travel
            </Link>
            <Link href="/services/printing" className="font-sans text-sm text-white/90 hover:text-white">
              Printing
            </Link>
            <Link href="/services/banking" className="font-sans text-sm text-white/90 hover:text-white">
              Banking &amp; Digital
            </Link>
            <Link href="/services/laptops" className="font-sans text-sm text-white/90 hover:text-white">
              Laptop Repair &amp; Sales
            </Link>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#FFDDB4]">
              Visit &amp; Hours
            </span>
            <span className="font-sans text-sm text-white/90">
              {siteConfig.address.short}
            </span>
            <span className="font-sans text-sm text-white/80">
              {siteConfig.hours[0].day}: {siteConfig.hours[0].time}
            </span>
            <a
              href={siteConfig.phoneHref}
              className="font-sans text-sm text-white/90 hover:text-white tabular-nums"
            >
              {siteConfig.phone}
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-sans text-sm text-white/75">
            DK Internet Point — Local Digital Service Centre
          </span>
          <span className="font-sans text-sm text-white/75">
            Government &middot; Travel &middot; Printing &middot; Banking
          </span>
        </div>
      </div>
    </footer>
  );
}
