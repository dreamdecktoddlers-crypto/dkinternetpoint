import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["flight-ticket-booking"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function FlightTicketBookingPage() {
  return <ServiceDetailTemplate service={service} />;
}
