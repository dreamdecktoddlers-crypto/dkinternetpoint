"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, MessageCircle, Phone } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/lib/config";

export default function MobileMenu({ isOpen, onClose, navLinks }) {
  const pathname = usePathname();

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isOpen}
    >
      <div
        className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />
      <nav
        aria-label="Mobile Navigation"
        className={`fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between p-6 border-l border-[#DCE6F2] transition-transform duration-200 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#DCE6F2]">
            <Image
              src="/images/dk-logo.jpg"
              alt="DK Internet Point"
              width={140}
              height={42}
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-sm text-[#0F172A] hover:bg-[#EFF6FF] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="mt-6 space-y-2">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block px-3.5 py-2.5 rounded-sm text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#EFF6FF] text-[#0052CC]"
                        : "text-[#0F172A] hover:bg-[#F7F9FF]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="pt-6 border-t border-[#DCE6F2] space-y-3">
          <a
            href={getWhatsAppUrl("Hello DK Internet Point, I have an enquiry.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-sm bg-[#0052CC] text-white font-semibold text-sm hover:bg-[#003B99] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href={siteConfig.phoneHref}
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-sm border border-[#C1C7D2] text-[#0F172A] font-semibold text-sm hover:bg-[#EFF6FF] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#0052CC]" />
            <span>{siteConfig.phone}</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
