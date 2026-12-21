import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["lamination"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function LaminationPage() {
  return <ServiceDetailTemplate service={service} />;
}
