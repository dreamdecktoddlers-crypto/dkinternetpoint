import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";

const category = {
  title: "Printing & Documentation",
  description:
    "Sharp black & white and colour laser printing, photocopy, high-DPI document scanning, thermal lamination, and instant passport-size photography in Bahadurgarh.",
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
};

export const metadata = {
  title: "Printing & Documentation in Bahadurgarh",
  description: category.description,
  alternates: { canonical: "/services/printing" },
};

export default function PrintingServicesPage() {
  return <CategoryPageTemplate category={category} />;
}
