import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";

const category = {
  title: "Banking & Digital Services",
  description:
    "Secure everyday domestic money transfers, AEPS assistance, mobile & DTH recharges, and electricity bill payments with printed receipts in Bahadurgarh.",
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
};

export const metadata = {
  title: "Banking & Digital Services in Bahadurgarh",
  description: category.description,
  alternates: { canonical: "/services/banking" },
};

export default function BankingServicesPage() {
  return <CategoryPageTemplate category={category} />;
}
