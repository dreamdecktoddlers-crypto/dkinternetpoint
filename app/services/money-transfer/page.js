import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["money-transfer"];

export const metadata = {
  title: `${service.title} in Bahadurgarh`,
  description: service.intro,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function MoneyTransferPage() {
  return <ServiceDetailTemplate service={service} />;
}
