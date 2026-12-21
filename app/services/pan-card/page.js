import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["pan-card"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function PanCardPage() {
  return <ServiceDetailTemplate service={service} />;
}
