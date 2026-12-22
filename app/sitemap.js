import { siteConfig } from "@/lib/config";
import { serviceDetails } from "@/lib/services";

export const dynamic = "force-static";

export default function sitemap() {
  const staticRoutes = ["", "/about", "/services", "/contact"].map((route) => ({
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

  const serviceRoutes = Object.keys(serviceDetails).map((slug) => ({
    url: `${siteConfig.url}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...serviceRoutes];
}
