"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, Menu } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/config";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`${
          isHome ? "fixed top-0 left-0 right-0" : "sticky top-0"
        } z-40 transition-all duration-300 ${
          isTransparent
            ? "bg-gradient-to-b from-[#0F172A]/65 to-transparent"
            : "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#DCE6F2]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-6">
          {/* Client Logo */}
          <Link
            href="/"
            className={`flex items-center group shrink-0 transition-all duration-300 ${
              isTransparent ? "bg-white/95 px-3 py-1.5 rounded-md shadow-sm" : ""
            }`}
          >
            <Image
              src="/images/dk-logo.jpg"
              alt="DK Internet Point — Computer & Online Service Point"
              width={180}
              height={54}
              priority
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </Link>

          {/* Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative font-sans text-sm font-semibold pb-1 transition-colors duration-150 ${
                    isTransparent
                      ? isActive
                        ? "text-white border-b-2 border-[#F59E0B]"
                        : "text-white/85 hover:text-white"
                      : isActive
                      ? "text-[#0052CC] border-b-2 border-[#F59E0B]"
                      : "text-[#475569] hover:text-[#0052CC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={getWhatsAppUrl("Hello DK Internet Point, I have an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white px-6 py-2.5 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052CC] transition-all duration-150"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`md:hidden p-2 rounded-sm transition-colors ${
                isTransparent
                  ? "text-white hover:bg-white/15"
                  : "text-[#0F172A] hover:bg-[#EFF6FF]"
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
