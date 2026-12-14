import { imageAssets } from "@/config/assets";
import { siteConfig } from "@/config/site";

const brand = siteConfig.name;
const area = siteConfig.serviceArea.summary;

export type Service = {
  slug: string;
  name: string;
  group: "lawn-landscaping";
  shortSummary: string;
  description: string;
  benefits: string[];
  process: string[];
  includes: { title: string; description: string }[];
  image: string;
  imageAlt: string;
  status: "active" | "coming_soon";
  statusNote?: string;
  seoTitle: string;
  seoDescription: string;
  relatedSlugs: string[];
  /** Short pill label on home service row (e.g. MOW). */
  homeCta?: string;
};

export const homeFeaturedServiceSlugs = [
  "lawn-mowing",
  "mulching",
  "aeration",
  "yard-clean-up",
  "leaf-clean-up",
  "residential-snow",
  "pet-waste-pickup",
] as const;

const estimateProcess = [
  "Share the property address and the service you need",
  "We review the request and follow up on your estimate",
  "Work is scheduled after scope is confirmed",
];

function serviceCopy(
  name: string,
  descriptionOverride?: string,
): Pick<
  Service,
  "shortSummary" | "description" | "benefits" | "process" | "includes" | "seoTitle" | "seoDescription"
> {
  const description =
    descriptionOverride ??
    `${brand} offers ${name} in ${area}. Request an estimate to confirm scope for your property.`;
  return {
    shortSummary: `${name} for properties in ${area}.`,
    description,
    benefits: siteConfig.trust.map((item) => item.title),
    process: estimateProcess,
    includes: [
      {
        title: name,
        description: "Details and pricing are confirmed with your estimate.",
      },
    ],
    seoTitle: `${name} | ${brand}`,
    seoDescription: `${name} from ${brand}, serving ${area}. Free estimates.`,
  };
}

export const serviceGroups = [{ id: "lawn-landscaping", label: "Lawn Care & Landscaping" }] as const;

export const services: Service[] = [
  {
    slug: "lawn-mowing",
    name: "Mowing",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Mowing",
      "With our mowing service, your lawn stays pristine and well cared for through the seasons. We use professional equipment and techniques to maintain your green space.",
    ),
    image: imageAssets.projects.mowing,
    imageAlt: "Manicured residential lawn after mowing",
    status: "active",
    homeCta: "Mow",
    relatedSlugs: ["aeration", "mulching", "yard-clean-up"],
  },
  {
    slug: "aeration",
    name: "Aeration",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Aeration",
      "Our aeration service helps your lawn get the oxygen, water, and nutrients it needs. We perforate the soil so air and moisture reach deep into the roots.",
    ),
    image: imageAssets.projects.aeration,
    imageAlt: "Lawn aeration service in progress",
    status: "active",
    homeCta: "Aerate",
    relatedSlugs: ["lawn-mowing", "mulching"],
  },
  {
    slug: "mulching",
    name: "Mulching",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Mulching",
      "We apply organic mulch to flower beds, trees, and shrubs for moisture retention and healthier soil.",
    ),
    image: imageAssets.projects.mulching,
    imageAlt: "Fresh mulch in landscaped planting beds",
    status: "active",
    homeCta: "Mulch",
    relatedSlugs: ["yard-clean-up", "lawn-mowing"],
  },
  {
    slug: "yard-clean-up",
    name: "Yard Clean-Up",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Yard Clean-Up",
      "One-time or recurring yard clean-up for a spotless, welcoming outdoor area tailored to your property.",
    ),
    image: imageAssets.projects.yardCleanup,
    imageAlt: "Residential yard after clean-up",
    status: "active",
    homeCta: "Yard",
    relatedSlugs: ["leaf-clean-up", "lawn-mowing"],
  },
  {
    slug: "leaf-clean-up",
    name: "Fall Leaves",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Fall Leaves",
      "Fall leaf collection and disposal so the lawn is clear through autumn.",
    ),
    image: imageAssets.projects.leafCleanup,
    imageAlt: "Fall leaves cleared from a residential lawn",
    status: "active",
    homeCta: "Leaves",
    relatedSlugs: ["yard-clean-up", "residential-snow"],
  },
  {
    slug: "residential-snow",
    name: "Residential Snow",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Residential Snow",
      "Residential snow clearing for driveways and walkways. Request an estimate and we’ll confirm scope for your property.",
    ),
    image: imageAssets.projects.residentialSnow,
    imageAlt: "Snow blower clearing a residential driveway",
    status: "active",
    homeCta: "Snow",
    relatedSlugs: ["leaf-clean-up", "yard-clean-up"],
  },
  {
    slug: "pet-waste-pickup",
    name: "Pet Waste Pick-up",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Pet Waste Pick-up",
      "Scheduled pet waste pick-up for residential yards. See visit plans and send a work request — Metro Mow Crew follows up to confirm.",
    ),
    image: imageAssets.projects.petWastePickup,
    imageAlt: "Pet waste pick-up bin and rake on a residential lawn",
    status: "active",
    homeCta: "Pets",
    relatedSlugs: ["lawn-mowing", "yard-clean-up"],
  },
  {
    slug: "bush-trimming",
    name: "Bush Trimming",
    group: "lawn-landscaping",
    ...serviceCopy(
      "Bush Trimming",
      "Precise bush and shrub trimming for healthy growth — preventing overgrowth, reducing disease risk, and shaping your landscape.",
    ),
    image: imageAssets.projects.yardCleanup,
    imageAlt: "Trimmed shrubs along a maintained lawn",
    status: "active",
    relatedSlugs: ["yard-clean-up", "mulching"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getActiveServices(): Service[] {
  return services.filter((s) => s.status === "active");
}

export function getServicesByGroup(group: Service["group"]): Service[] {
  return getActiveServices().filter((s) => s.group === group);
}

export function getHomeFeaturedServices(): Service[] {
  return homeFeaturedServiceSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => s !== undefined && s.status === "active");
}
