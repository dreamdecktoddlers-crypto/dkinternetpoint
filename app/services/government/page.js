import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";

const category = {
  title: "Government Services",
  description:
    "End-to-end form filling, document scanning, and acknowledgement tracking for PAN Card, Aadhaar assistance, Voter ID, Passport, and state certificates at DK Internet Point, Bahadurgarh.",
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
};

export const metadata = {
  title: "Government Services in Bahadurgarh",
  description: category.description,
  alternates: { canonical: "/services/government" },
};

export default function GovernmentServicesPage() {
  return <CategoryPageTemplate category={category} />;
}
