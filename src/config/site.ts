function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  return "https://www.metromowcrew.com";
}

/**
 * Public pages are indexable on the production domain.
 * Previews, localhost, and *.vercel.app stay noindex so drafts are not the URL Google ranks.
 * NEXT_PUBLIC_ALLOW_INDEXING=false forces noindex. =true forces indexing.
 */
export function allowIndexing(): boolean {
  const explicit = process.env.NEXT_PUBLIC_ALLOW_INDEXING;
  if (explicit === "false") return false;
  if (explicit === "true") return true;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return false;
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? "";
  if (!configured) return process.env.VERCEL_ENV === "production";
  if (configured.includes("localhost") || configured.includes("127.0.0.1") || configured.includes("vercel.app")) {
    return false;
  }
  return true;
}

export const siteConfig = {
  name: "Metro Mow Crew",
  legalName: "Metro Mow Crew",
  positioning: "Landscaping & Lawn Care",
  tagline: "Say Hello To Metro Mow",
  heroTitle: "Leading the Way in Lawn Care and Landscaping",
  whyChoose: {
    title: "Why Choose Metro Mow Crew?",
    points: [
      "Locally owned and operated",
      "Courteous and professional service",
      "Exceptional results",
      "Fully licensed and insured",
    ],
  },
  estimateCta: "Get a Free Quote",
  quoteHref: "/request-quote",
  contactCta: "Contact Us",
  contactHref: "/contact",
  petWasteHref: "/pet-waste-cleanup",
  /** Homepage / service “Book now” for pet waste — scrolls to Jobber forms */
  petWasteBookHref: "/pet-waste-cleanup#pet-waste-request-forms",
  /** Homepage / service “Book now” for weekly mowing */
  weeklyMowingBookHref: "/services/lawn-mowing#weekly-mowing-request",
  description:
    "Your go-to for landscaping and lawn care in Indianapolis, Avon, Plainfield, and nearby areas — mowing, aeration, mulching, yard clean-up, fall leaves, residential snow, and pet waste pick-up.",
  siteUrl: resolveSiteUrl(),
  phoneDisplay: "(317) 767-5689",
  phoneHref: "tel:+13177675689",
  smsHref: "sms:+13177675689",
  email: "sales@metromowcrew.com",
  publicWebsite: "metromowcrew.com",
  publicWebsiteHref: "https://www.metromowcrew.com",
  serviceArea: {
    primary: "Indianapolis",
    summary: "Indianapolis, Avon, Plainfield & nearby",
    cities: ["Indianapolis", "Avon", "Plainfield"] as string[],
    note: "Landscaping and lawn care throughout Indianapolis, Avon, Plainfield, and nearby communities.",
  },
  address: {
    city: "Indianapolis",
    state: "IN",
    region: "Indiana",
    zip: "",
  },
  social: {
    googleMaps: null as string | null,
    instagram: null as string | null,
    facebook: null as string | null,
    messenger: null as string | null,
    tiktok: null as string | null,
  },
  trust: [
    {
      title: "Attention to detail",
      description: "We pay close attention to detail on every job.",
    },
    {
      title: "Customer satisfaction",
      description: "Customer satisfaction is a top priority on every visit.",
    },
    {
      title: "Professional & reliable",
      description: "Seasoned professionals committed to enhancing your outdoor space.",
    },
  ] as const,
  hours: [
    {
      days: "By appointment",
      hours: "Call or request an estimate",
    },
  ],
  responseTime:
    "Need lawn work? Use Get a Free Quote. Have a question or want to talk with the owner? Use Contact Us.",
  developer: {
    name: "Signal Works",
    platformLabel: "Signal Works Platform",
    url: "https://hiresignalworks.com",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Our Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

