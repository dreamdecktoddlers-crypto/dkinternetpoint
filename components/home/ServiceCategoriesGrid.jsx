import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileText, Train, Printer, ArrowLeftRight } from "lucide-react";

const categories = [
  {
    number: "01",
    title: "Government Services",
    description: "PAN Card, Aadhaar Assistance, Online Forms.",
    detail: "New applications, corrections, and state portal certificates.",
    href: "/services/pan-card",
    icon: FileText,
    span: "lg:col-span-7",
    variant: "dark",
  },
  {
    number: "02",
    title: "Travel & Booking",
    description: "Train Tickets, Flight Tickets, Bus Booking.",
    detail: "Route checks, seat availability, and printed e-tickets.",
    href: "/services/train-ticket-booking",
    icon: Train,
    span: "lg:col-span-5",
    variant: "light",
  },
  {
    number: "03",
    title: "Printing & Documents",
    description: "Photocopy, Printing, Scanning, Lamination.",
    detail: "B&W and colour laser prints, passport photos, and binding.",
    href: "/services/printing-photocopy",
    icon: Printer,
    image: "/images/printing-service.jpg",
    span: "lg:col-span-5",
    variant: "photo",
  },
  {
    number: "04",
    title: "Banking & Payments",
    description: "Money Transfer, Recharge, Bill Payments",
    detail: "Domestic money transfer, AEPS, mobile, DTH, and electricity bills.",
    href: "/services/money-transfer",
    icon: ArrowLeftRight,
    span: "lg:col-span-7",
    variant: "accent",
  },
];

export default function ServiceCategoriesGrid() {
  return (
    <section className="bg-white py-20 sm:py-24 border-b border-[#101F33]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D98D4C] mb-3">
              Service Categories
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101F33]">
              What Can We Help You With?
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#101F33] hover:text-[#D98D4C] transition-colors border-b border-[#101F33]/30 pb-1 self-start sm:self-auto"
          >
            View Complete Directory
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isDark = cat.variant === "dark";
            const isPhoto = cat.variant === "photo";
            const isAccent = cat.variant === "accent";

            if (isPhoto) {
              return (
                <Link
                  key={cat.number}
                  href={cat.href}
                  className={`group ${cat.span} relative overflow-hidden border border-[#101F33]/15 min-h-[250px] flex flex-col justify-between p-8 sm:p-9 bg-[#101F33] text-white`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover opacity-35 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-heading text-sm font-bold tracking-widest text-[#D98D4C]">
                        {cat.number}
                      </span>
                      <Icon className="w-5 h-5 text-white/80" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className="w-5 h-5 text-white/70 group-hover:text-[#D98D4C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative z-10 mt-10">
                    <h3 className="font-heading text-2xl font-bold text-white mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-white/85 font-medium">{cat.description}</p>
                    <p className="text-xs text-white/65 mt-1">{cat.detail}</p>
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={cat.number}
                href={cat.href}
                className={`group ${cat.span} p-8 sm:p-10 flex flex-col justify-between min-h-[250px] transition-colors border ${
                  isDark
                    ? "bg-[#101F33] border-[#101F33] text-white hover:bg-[#202936]"
                    : isAccent
                    ? "bg-[#F5F2EA] border-[#101F33]/15 text-[#101F33] hover:border-[#D98D4C]"
                    : "bg-white border-[#101F33]/15 text-[#101F33] hover:border-[#101F33]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-sm font-bold tracking-widest text-[#D98D4C]">
                      {cat.number}
                    </span>
                    <Icon
                      className={`w-5 h-5 ${
                        isDark ? "text-white/75" : "text-[#101F33]/75"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <ArrowUpRight
                    className={`w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isDark
                        ? "text-white/60 group-hover:text-[#D98D4C]"
                        : "text-[#858B93] group-hover:text-[#101F33]"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-10">
                  <h3
                    className={`font-heading text-2xl sm:text-[1.65rem] font-bold mb-2 ${
                      isDark ? "text-white" : "text-[#101F33]"
                    }`}
                  >
                    {cat.title}
                  </h3>
                  <p
                    className={`text-sm sm:text-base font-medium ${
                      isDark ? "text-white/85" : "text-[#202936]"
                    }`}
                  >
                    {cat.description}
                  </p>
                  <p
                    className={`text-xs sm:text-sm mt-1.5 ${
                      isDark ? "text-white/65" : "text-[#858B93]"
                    }`}
                  >
                    {cat.detail}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
