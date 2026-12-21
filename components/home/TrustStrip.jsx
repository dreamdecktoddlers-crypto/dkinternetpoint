import { FileText, Printer, Train, ArrowLeftRight } from "lucide-react";

const highlights = [
  {
    icon: FileText,
    title: "Government Form Assistance",
    subtitle: "Online applications & certificates",
  },
  {
    icon: Printer,
    title: "Printing & Documentation",
    subtitle: "B&W, colour, scanning & lamination",
  },
  {
    icon: Train,
    title: "Travel Booking Assistance",
    subtitle: "Train, flight & bus tickets",
  },
  {
    icon: ArrowLeftRight,
    title: "Digital Payment Services",
    subtitle: "Money transfer, AEPS & bills",
  },
];

export default function TrustStrip() {
  return (
    <section className="bg-white border-b border-[#E7E8E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-[#F8F7F2] border border-[#E7E8E5] flex items-center justify-center text-[#142B49] shrink-0">
                  <Icon className="w-5 h-5 text-[#E89A45]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-sm text-[#142B49]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#737B85] mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
