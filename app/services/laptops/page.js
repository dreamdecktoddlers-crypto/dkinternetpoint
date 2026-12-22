import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";

const category = {
  title: "Laptop Repair & Sales",
  description:
    "Reliable laptop diagnostics, SSD/RAM upgrades, OS installation, and quality-tested new & refurbished laptops for students and everyday work in Bahadurgarh.",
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
};

export const metadata = {
  title: "Laptop Repair & Sales in Bahadurgarh",
  description: category.description,
  alternates: { canonical: "/services/laptops" },
};

export default function LaptopServicesPage() {
  return <CategoryPageTemplate category={category} />;
}
