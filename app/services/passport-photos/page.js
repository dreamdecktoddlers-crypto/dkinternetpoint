import ServiceDetailTemplate from "@/components/services/ServiceDetailTemplate";
import { serviceDetails } from "@/lib/services";

const service = serviceDetails["passport-photos"];

export const metadata = {
  title: `${service.title} in Bahadurgarh`,
  description: service.intro,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function PassportPhotosPage() {
  return <ServiceDetailTemplate service={service} />;
}
