import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { popularServices } from "@/lib/services";
import ServiceIcon from "@/components/shared/ServiceIcon";

export default function PopularServices() {
  return (
    <section className="bg-[#F8F7F2] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E89A45] mb-2">
              What We Offer
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#142B49]">
              Services That Make Your Work Easier
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#142B49] hover:text-[#E89A45] transition-colors"
          >
            View all services
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {popularServices.map((service) => (
            <Link
              key={service.title}
              href={`/services/${service.slug}`}
              className={`group rounded-lg p-6 border transition-all duration-200 flex flex-col justify-between ${
                service.featured
                  ? "bg-[#142B49] border-[#142B49] text-white hover:bg-[#102239]"
                  : "bg-white border-[#E7E8E5] text-[#252B33] hover:border-[#142B49]/40 hover:shadow-sm"
              }`}
            >
              <div>
                <div
                  className={`w-10 h-10 rounded-md flex items-center justify-center mb-4 ${
                    service.featured
                      ? "bg-white/10 text-[#E89A45]"
                      : "bg-[#F8F7F2] text-[#142B49] border border-[#E7E8E5]"
                  }`}
                >
                  <ServiceIcon name={service.icon} className="w-5 h-5" />
                </div>
                <h3
                  className={`font-heading font-semibold text-base mb-2 ${
                    service.featured ? "text-white" : "text-[#142B49]"
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    service.featured ? "text-white/80" : "text-[#737B85]"
                  }`}
                >
                  {service.description}
                </p>
              </div>

              <div
                className={`mt-5 pt-4 border-t flex items-center justify-between text-xs font-semibold uppercase tracking-wider ${
                  service.featured
                    ? "border-white/15 text-[#E89A45]"
                    : "border-[#E7E8E5] text-[#142B49] group-hover:text-[#E89A45]"
                }`}
              >
                <span>Learn More</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
