import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["government-forms"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function GovernmentFormsPage() {
  return <ServiceDetailTemplate service={service} />;
}
