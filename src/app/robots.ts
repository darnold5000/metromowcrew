import type { MetadataRoute } from "next";
import { isQuoteFormPublic } from "@/config/jobber";
import { allowIndexing, siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (!allowIndexing()) {
    return {
      rules: { userAgent: "*", disallow: "/" },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/login",
        "/api",
        "/access-disabled",
        ...(isQuoteFormPublic() ? [] : ["/request-quote", "/request-estimate"]),
      ],
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
