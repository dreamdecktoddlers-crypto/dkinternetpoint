import Image from "next/image";

const reasons = [
  "Multiple services under one roof",
  "Assistance with online applications",
  "Printing and documentation support",
  "Travel booking assistance",
  "Customer-focused service",
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F5F2EA] py-20 sm:py-24 border-b border-[#101F33]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-4/3 w-full overflow-hidden bg-[#101F33]">
              <Image
                src="/images/customer-assistance.jpg"
                alt="Customer receiving online application assistance at DK Internet Point"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D98D4C]">
              Why Choose Us
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101F33] leading-tight">
              Your Convenient Local Digital Service Centre
            </h2>
            <p className="text-base text-[#858B93] leading-relaxed">
              We focus on practical, clear, and dependable assistance so you can
              complete your online forms, printouts, bookings, and digital
              payments without confusion.
            </p>

            <ul className="divide-y divide-[#101F33]/10 border-t border-b border-[#101F33]/10 pt-1">
              {reasons.map((reason, idx) => (
                <li
                  key={reason}
                  className="py-3.5 flex items-center justify-between text-sm sm:text-base font-medium text-[#202936]"
                >
                  <span>{reason}</span>
                  <span className="font-heading text-xs font-bold text-[#D98D4C]">
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
