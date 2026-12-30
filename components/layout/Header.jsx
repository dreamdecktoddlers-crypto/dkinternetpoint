"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, Menu, ChevronDown, ChevronRight } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/config";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/photo-tool", label: "Tools", hasToolsDropdown: true },
  { href: "/contact", label: "Contact" },
];

export const toolsMenuData = [
  { label: "DK Photo Tool (Passport & PAN)", href: "/photo-tool" },
  { label: "Typing Tutor (Lessons & Games)", href: "/typing-tutor" },
];

export const serviceMenuData = [
  {
    title: "Government Services",
    href: "/services/government",
    items: [
      { label: "PAN Card (Application & Correction)", href: "/services/pan-card" },
      { label: "Aadhaar Assistance", href: "/services/aadhaar-assistance" },
      { label: "Voter ID Services", href: "/services/voter-id" },
      { label: "Passport Application Assistance", href: "/services/passport" },
      { label: "Income Certificate", href: "/services/income-certificate" },
      { label: "Caste Certificate", href: "/services/caste-certificate" },
      { label: "Residence Certificate", href: "/services/residence-certificate" },
      { label: "Online Government Forms", href: "/services/government-forms" },
    ],
  },
  {
    title: "Travel & Ticket Booking",
    href: "/services/travel",
    items: [
      { label: "Train Ticket Booking", href: "/services/train-ticket-booking" },
      { label: "Flight Ticket Booking", href: "/services/flight-ticket-booking" },
      { label: "Bus Ticket Booking", href: "/services/bus-ticket-booking" },
    ],
  },
  {
    title: "Printing & Documentation",
    href: "/services/printing",
    items: [
      { label: "Printing & Photocopy", href: "/services/printing-photocopy" },
      { label: "Lamination", href: "/services/lamination" },
      { label: "Passport Size Photos", href: "/services/passport-photos" },
    ],
  },
  {
    title: "Banking & Digital Services",
    href: "/services/banking",
    items: [
      { label: "Money Transfer & AEPS", href: "/services/money-transfer" },
      { label: "Mobile, DTH & Electricity Bills", href: "/services/bill-payments" },
    ],
  },
  {
    title: "Laptop Repair & Sales",
    href: "/services/laptops",
    items: [
      { label: "Laptop Repair & Servicing", href: "/services/laptop-repair" },
      { label: "Laptop Sales (New & Refurbished)", href: "/services/laptop-sales" },
    ],
  },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [activeCatIdx, setActiveCatIdx] = useState(0);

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

              if (link.hasToolsDropdown) {
                const isToolActive =
                  pathname.startsWith("/photo-tool") ||
                  pathname.startsWith("/typing-tutor");
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setToolsOpen(true)}
                    onMouseLeave={() => setToolsOpen(false)}
                  >
                    <button
                      type="button"
                      className={`inline-flex items-center gap-1 font-sans text-sm font-semibold pb-1 transition-colors duration-150 ${
                        isTransparent
                          ? isToolActive
                            ? "text-white border-b-2 border-[#F59E0B]"
                            : "text-white/85 hover:text-white"
                          : isToolActive
                          ? "text-[#0052CC] border-b-2 border-[#F59E0B]"
                          : "text-[#475569] hover:text-[#0052CC]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    {toolsOpen && (
                      <div className="absolute left-0 top-full pt-2 z-50">
                        <div className="bg-white border border-[#DCE6F2] rounded-md shadow-xl p-2 min-w-[260px]">
                          <ul className="space-y-0.5">
                            {toolsMenuData.map((tool) => (
                              <li key={tool.href}>
                                <Link
                                  href={tool.href}
                                  onClick={() => setToolsOpen(false)}
                                  className="block px-3 py-2 rounded-sm text-sm text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#0052CC] transition-colors"
                                >
                                  {tool.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (link.hasDropdown) {
                return (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`inline-flex items-center gap-1 font-sans text-sm font-semibold pb-1 transition-colors duration-150 ${
                        isTransparent
                          ? isActive
                            ? "text-white border-b-2 border-[#F59E0B]"
                            : "text-white/85 hover:text-white"
                          : isActive
                          ? "text-[#0052CC] border-b-2 border-[#F59E0B]"
                          : "text-[#475569] hover:text-[#0052CC]"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>

                    {/* Multi-level Dropdown */}
                    {servicesOpen && (
                      <div className="absolute left-0 top-full pt-2 z-50">
                        <div className="bg-white border border-[#DCE6F2] rounded-md shadow-xl flex overflow-hidden min-w-[540px]">
                          {/* Left: Categories */}
                          <div className="w-60 bg-[#F8FAFC] border-r border-[#DCE6F2] py-2">
                            {serviceMenuData.map((cat, idx) => (
                              <Link
                                key={cat.title}
                                href={cat.href}
                                onMouseEnter={() => setActiveCatIdx(idx)}
                                onClick={() => setServicesOpen(false)}
                                className={`flex items-center justify-between px-4 py-2.5 text-sm font-medium transition-colors ${
                                  activeCatIdx === idx
                                    ? "bg-white text-[#0052CC] font-semibold border-l-2 border-[#0052CC]"
                                    : "text-[#0F172A] hover:bg-white/70"
                                }`}
                              >
                                <span>{cat.title}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-[#64748B]" />
                              </Link>
                            ))}
                          </div>

                          {/* Right: Sub-menu Services */}
                          <div className="flex-1 p-3 bg-white">
                            <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#835500]">
                              {serviceMenuData[activeCatIdx].title}
                            </p>
                            <ul className="mt-1 space-y-0.5">
                              {serviceMenuData[activeCatIdx].items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    onClick={() => setServicesOpen(false)}
                                    className="block px-3 py-2 rounded-sm text-sm text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#0052CC] transition-colors"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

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
