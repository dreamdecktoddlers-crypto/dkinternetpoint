import Image from "next/image";
import GsapReveal from "@/components/shared/GsapReveal";

const steps = [
  {
    step: "Step 1",
    title: "Confirm Documents",
    description:
      "Message us on WhatsApp before visiting so you bring the exact required IDs.",
  },
  {
    step: "Step 2",
    title: "Accurate Filing",
    description:
      "We verify every spelling, date, and scan resolution right in front of you.",
  },
  {
    step: "Step 3",
    title: "Receipt & Print",
    description:
      "Walk out with your printed acknowledgement slip, ticket, or laminated copy.",
  },
];

export default function DeepBlueProcessBand() {
  return (
    <section className="bg-[#003B99] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <GsapReveal variant="clip-reveal" className="lg:col-span-5">
            <div className="relative w-full h-80 overflow-hidden rounded-xs">
              <Image
                src="/images/printing-service.jpg"
                alt="Document printing and lamination station at DK Internet Point"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </GsapReveal>

          <GsapReveal variant="fade-right" className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#FFDDB4]">
                HOW WE WORK
              </span>
              <h2 className="font-heading text-3xl font-bold text-white leading-tight">
                Zero portal confusion. Clear checklists and verified filing.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#0052CC]">
              {steps.map((item) => (
                <div key={item.step} className="flex flex-col gap-1">
                  <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[#FFDDB4]">
                    {item.step}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="font-sans text-sm text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}
