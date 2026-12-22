import CategoryPageTemplate from "@/components/services/CategoryPageTemplate";

const category = {
  title: "Travel & Ticket Booking",
  description:
    "Confirmed train, flight, and bus ticket booking assistance with instant printed itineraries and WhatsApp PDF copies at DK Internet Point, Bahadurgarh.",
  whatsappMsg:
    "Hello DK Internet Point, I want to enquire about Travel Ticket Booking services. Please share the details.",
  services: [
    {
      name: "Train Ticket Booking",
      description:
        "General, Tatkal, and senior citizen rail reservations with PNR updates.",
      whatsappMsg:
        "Hello DK Internet Point, I want to enquire about Train Ticket Booking. Please share the details.",
    },
    {
      name: "Flight Ticket Booking",
      description:
        "Domestic and international airfares, web check-in, and printed boarding passes.",
      whatsappMsg:
        "Hello DK Internet Point, I want to enquire about Flight Ticket Booking. Please share the details.",
    },
    {
      name: "Bus Ticket Booking",
      description:
        "AC sleeper, Volvo, and state transport intercity seat reservations.",
      whatsappMsg:
        "Hello DK Internet Point, I want to enquire about Bus Ticket Booking. Please share the details.",
    },
  ],
};

export const metadata = {
  title: "Travel & Ticket Booking in Bahadurgarh",
  description: category.description,
  alternates: { canonical: "/services/travel" },
};

export default function TravelServicesPage() {
  return <CategoryPageTemplate category={category} />;
}
