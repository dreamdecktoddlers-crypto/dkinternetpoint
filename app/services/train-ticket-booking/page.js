import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["train-ticket-booking"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function TrainTicketBookingPage() {
  return <ServiceDetailTemplate service={service} />;
}
