import { siteConfig } from "@/lib/config";
import { serviceDetails } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap() {
  const staticRoutes = ["", "/about", "/contact", "/photo-tool", "/typing-tutor"].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  const categoryRoutes = [
    "/services/government",
    "/services/travel",
    "/services/printing",
    "/services/banking",
    "/services/laptops",
  ].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const serviceSlugs = new Set([
    ...Object.keys(serviceDetails),
    "voter-id",
    "passport",
    "income-certificate",
    "caste-certificate",
    "residence-certificate",
    "bus-ticket-booking",
    "passport-photos",
    "bill-payments",
    "laptop-repair",
    "laptop-sales",
  ]);

  const serviceRoutes = Array.from(serviceSlugs).map((slug) => ({
    url: `${siteConfig.url}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...serviceRoutes];
}
