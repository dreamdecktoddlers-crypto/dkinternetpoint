import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["aadhaar-assistance"];

export const metadata = {
  title: service.title,
  description: service.intro,
};

export default function AadhaarAssistancePage() {
  return <ServiceDetailTemplate service={service} />;
}
