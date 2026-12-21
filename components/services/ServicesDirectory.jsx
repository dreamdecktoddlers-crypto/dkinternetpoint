"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/config";

const desks = [
  {
    id: "government",
    title: "Government Services",
    description:
      "End-to-end form filling, document scanning, and acknowledgement tracking for central and state citizen services.",
    whatsappMsg:
      "Hello DK Internet Point, I want to enquire about Government Services. Please share the details.",
    services: [
      {
        name: "PAN Card Application",
        description:
          "New NSDL / UTIITSL PAN filing with Aadhaar e-KYC or physical document scan.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about PAN Card Application services. Please share the details.",
      },
      {
        name: "PAN Card Correction",
        description:
          "Name, date of birth, father's name, photo, or signature update and reprint.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about PAN Card Correction services. Please share the details.",
      },
      {
        name: "Aadhaar Assistance",
        description:
          "Address update support, PVC card order, e-Aadhaar download, and slot booking.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Aadhaar Assistance services. Please share the details.",
      },
      {
        name: "Voter ID Services",
        description:
          "New Form-6 registration, constituency transfer, and EPIC correction requests.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Voter ID Services. Please share the details.",
      },
      {
        name: "Passport Application Assistance",
        description:
          "Fresh and renewal Passport Seva form submission and PSK appointment scheduling.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Passport Application Assistance. Please share the details.",
      },
      {
        name: "Income Certificate",
        description:
          "State e-District portal filing for scholarship, EWS, and government scheme eligibility.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Income Certificate services. Please share the details.",
      },
      {
        name: "Caste Certificate",
        description:
          "Online application, supporting affidavit scan, and status verification.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Caste Certificate services. Please share the details.",
      },
      {
        name: "Residence Certificate",
        description:
          "Domicile / residence certificate filing with address proof upload.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Residence Certificate services. Please share the details.",
      },
      {
        name: "Online Government Forms",
        description:
          "SSC, UPSC, State PSC, university admissions, scholarship portals, and recruitment admit cards with exact photo/signature resizing.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Online Government Forms. Please share the details.",
      },
    ],
  },
  {
    id: "travel",
    title: "Travel & Ticket Booking",
    description:
      "Confirmed bookings with instant printed tickets and WhatsApp PDF copies for hassle-free journeys.",
    whatsappMsg:
      "Hello DK Internet Point, I want to enquire about Travel Ticket Booking services. Please share the details.",
    services: [
      {
        name: "Train Ticket Booking",
        description:
          "General, Tatkal, and senior citizen IRCTC rail reservations with PNR updates.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Train Ticket Booking. Please share the details.",
      },
      {
        name: "Flight Ticket Booking",
        description:
          "Domestic and international airfares, web check-in, and printed boarding passes.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Flight Ticket Booking. Please share the details.",
      },
      {
        name: "Bus Ticket Booking",
        description:
          "AC sleeper, Volvo, and state transport intercity seat reservations.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Bus Ticket Booking. Please share the details.",
      },
    ],
  },
  {
    id: "printing",
    title: "Printing & Documentation",
    description:
      "Sharp laser output, clean document digitization, protective lamination, and instant studio-lit passport photographs.",
    whatsappMsg:
      "Hello DK Internet Point, I want to enquire about Printing and Photography services. Please share the details.",
    services: [
      {
        name: "Black & White Printing",
        description:
          "Fast single or double-sided laser prints for assignments, forms, and reports.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Black & White Printing. Please share the details.",
      },
      {
        name: "Colour Printing",
        description:
          "Vibrant colour prints for certificates, ID cards, project charts, and brochures.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Colour Printing. Please share the details.",
      },
      {
        name: "Photocopy",
        description:
          "Clear A4 and Legal-size document copying while you wait.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Photocopy services. Please share the details.",
      },
      {
        name: "Document Scanning",
        description:
          "High-resolution PDF or JPG scans formatted to exact portal KB limits.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Document Scanning services. Please share the details.",
      },
      {
        name: "Lamination",
        description:
          "Heavy-micron thermal lamination for Aadhaar, marksheets, and certificates.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Document Lamination. Please share the details.",
      },
      {
        name: "Passport Size Photography",
        description:
          "Instant studio-lit passport & visa photos with digital soft copy included.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Passport Size Photography. Please share the details.",
      },
    ],
  },
  {
    id: "banking",
    title: "Banking & Digital Services",
    description:
      "Secure everyday cash transfers, biometric withdrawals, recharges, and bill settlements with instant confirmation.",
    whatsappMsg:
      "Hello DK Internet Point, I want to enquire about Banking and Digital Payment services. Please share the details.",
    services: [
      {
        name: "Money Transfer",
        description:
          "Instant IMPS / NEFT domestic bank transfers across all major Indian banks.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Money Transfer services. Please share the details.",
      },
      {
        name: "AEPS",
        description:
          "Aadhaar-enabled cash withdrawal, balance enquiry, and mini statements.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about AEPS banking services. Please share the details.",
      },
      {
        name: "Mobile Recharge",
        description:
          "Prepaid plans, data packs, and postpaid bill payments for all telecom networks.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Mobile Recharge services. Please share the details.",
      },
      {
        name: "DTH Recharge",
        description:
          "Instant DTH top-ups and pack renewals for Tata Play, Airtel, Dish TV & more.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about DTH Recharge services. Please share the details.",
      },
      {
        name: "Electricity Bill Payment",
        description:
          "BBPS-verified electricity bill settlement with official printed payment receipt.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Electricity Bill Payment. Please share the details.",
      },
    ],
  },
  {
    id: "laptops",
    title: "Laptop Repair & Sales",
    description:
      "Reliable laptop diagnostics, hardware upgrades, and quality-tested new & refurbished laptops for students and everyday work.",
    whatsappMsg:
      "Hello DK Internet Point, I want to enquire about Laptop Repair or Laptop Sales. Please share the details.",
    services: [
      {
        name: "Laptop Repair & Servicing",
        description:
          "Screen, keyboard, and battery replacement, SSD & RAM upgrades, Windows/software installation, and general troubleshooting.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about Laptop Repair and Servicing. Please share the details.",
      },
      {
        name: "Laptop Sales (New & Refurbished)",
        description:
          "Quality-checked new and refurbished laptops suited for students, office work, and home use with honest guidance.",
        whatsappMsg:
          "Hello DK Internet Point, I want to enquire about buying a Laptop (New or Refurbished). Please share available options.",
      },
    ],
  },
];

export default function ServicesDirectory() {
  const [activeId, setActiveId] = useState(desks[0].id);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && desks.some((d) => d.id === hash)) {
      setActiveId(hash);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const activeDesk = desks.find((d) => d.id === activeId) || desks[0];

  return (
    <section className="bg-[#F8FAFC] border-b border-[#DCE6F2] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar — Sticky while scrolling on desktop */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-white border border-[#DCE6F2] rounded-sm shadow-xs overflow-hidden">
            <div className="px-5 pt-5 pb-3 border-b border-[#DCE6F2]">
              <h1 className="font-heading text-lg font-bold text-[#0052CC]">
                Services
              </h1>
              <span className="block w-10 h-0.5 bg-[#F59E0B] mt-1.5" aria-hidden="true" />
            </div>

            <nav
              aria-label="Service Categories"
              className="flex lg:block overflow-x-auto lg:overflow-visible divide-x lg:divide-x-0 lg:divide-y divide-[#DCE6F2]"
            >
              {desks.map((desk) => {
                const isActive = desk.id === activeId;
                return (
                  <button
                    key={desk.id}
                    type="button"
                    onClick={() => setActiveId(desk.id)}
                    className={`shrink-0 lg:w-full text-left px-4 lg:px-5 py-3 lg:py-3.5 flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap transition-colors duration-150 ${
                      isActive
                        ? "bg-[#EFF6FF]/60 font-bold text-[#0052CC] border-b-2 lg:border-b-0 lg:border-r-3 border-[#0052CC]"
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0052CC]"
                    }`}
                  >
                    <span
                      className={`text-xs ${
                        isActive ? "text-[#0052CC]" : "text-[#64748B]"
                      }`}
                      aria-hidden="true"
                    >
                      ❖
                    </span>
                    <span>{desk.title}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Detail Panel */}
          <div className="lg:col-span-8 bg-white border border-[#DCE6F2] rounded-sm p-6 md:p-8 space-y-6">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#0052CC]">
                {activeDesk.title}
              </h2>
              <p className="font-sans text-base text-[#475569] mt-2 leading-relaxed">
                {activeDesk.description}
              </p>
              <div className="mt-4">
                <a
                  href={getWhatsAppUrl(activeDesk.whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0052CC] text-white px-5 py-2.5 rounded-sm font-sans text-sm font-semibold hover:bg-[#003B99] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="pt-6 border-t border-[#DCE6F2] grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeDesk.services.map((service) => (
                <div
                  key={service.name}
                  className="bg-[#F8FAFC] border border-[#DCE6F2] rounded-sm p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[#0F172A]">
                      {service.name}
                    </h3>
                    <p className="font-sans text-sm text-[#475569] mt-1">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={getWhatsAppUrl(service.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-[#155C45] hover:underline pt-2 border-t border-[#DCE6F2]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
