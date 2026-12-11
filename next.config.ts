import type { NextConfig } from "next";

import { isQuoteFormPublic } from "./src/config/jobber";
import { allowIndexing } from "./src/config/site";

function quoteFrameSrc(): string {
  const origin = process.env.NEXT_PUBLIC_YARDQUOTE_ORIGIN?.trim().replace(/\/$/, "");
  const extra = origin ? ` ${origin}` : "";
  return `frame-src 'self' https://clienthub.getjobber.com https://www.jobberonline.com${extra}; frame-ancestors 'self'`;
}

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/gallery", destination: "/projects", permanent: true },
      { source: "/services/mowing", destination: "/services/lawn-mowing", permanent: true },
      { source: "/request-estimate", destination: "/request-quote", permanent: false },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
    ];
  },
  async headers() {
    const robotsValue = allowIndexing() ? "index, follow" : "noindex, nofollow";
    const noindex = { key: "X-Robots-Tag", value: "noindex, nofollow" };
    const hiddenQuote = isQuoteFormPublic()
      ? []
      : [
          { source: "/request-quote", headers: [noindex] },
          { source: "/request-estimate", headers: [noindex] },
        ];
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: robotsValue },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      { source: "/admin", headers: [noindex] },
      { source: "/admin/:path*", headers: [noindex] },
      { source: "/login", headers: [noindex] },
      { source: "/login/:path*", headers: [noindex] },
      { source: "/api/:path*", headers: [noindex] },
      { source: "/access-disabled", headers: [noindex] },
      ...hiddenQuote,
      {
        source: "/request-quote",
        headers: [
          {
            key: "Content-Security-Policy",
            value: quoteFrameSrc(),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
