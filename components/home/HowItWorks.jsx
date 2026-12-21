const steps = [
  {
    number: "01",
    title: "Choose Your Service",
    description:
      "Browse our government, printing, travel, or digital payment services to see what you need.",
  },
  {
    number: "02",
    title: "Contact Our Team",
    description:
      "Visit DK Internet Point in person or reach out on WhatsApp or phone to check required documents.",
  },
  {
    number: "03",
    title: "Get Assistance",
    description:
      "Our operator helps you complete your form, printout, booking, or payment cleanly and promptly.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-20 sm:py-24 border-b border-[#101F33]/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D98D4C] mb-3">
            Simple Process
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#101F33]">
            How It Works
          </h2>
        </div>

        <div className="relative">
          {/* Connecting Horizontal Line on Desktop */}
          <div
            className="hidden md:block absolute top-6 left-0 right-0 h-[1px] bg-[#101F33]/15"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-[#101F33] text-[#D98D4C] font-heading font-bold text-sm tracking-widest mb-6 border-4 border-white">
                  {step.number}
                </div>
                <h3 className="font-heading text-xl font-bold text-[#101F33] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#858B93] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
