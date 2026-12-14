import type { MetadataRoute } from "next";
import { isQuoteFormPublic } from "@/config/jobber";
import { allowIndexing, siteConfig } from "@/config/site";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowIndexing()) return [];
  const base = siteConfig.siteUrl;
  const staticRoutes = [
    "",
    "/services",
    "/projects",
    "/about",
    "/service-area",
    "/reviews",
    ...(isQuoteFormPublic() ? ["/request-quote"] : []),
    "/contact",
    "/faq",
    "/pet-waste-cleanup",
    "/privacy",
    "/terms",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...services.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
