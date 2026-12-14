import Image from "next/image";
import Link from "next/link";

import { JobberWorkRequestEmbed } from "@/components/forms/jobber-work-request-embed";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
import { petWastePlans } from "@/config/jobber-pet-waste";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

const FORM_SECTION_ID = "pet-waste-request-form";

export const metadata = createPageMetadata({
  title: "Pet Waste Cleanup",
  description: `Residential pet waste pickup from ${siteConfig.name} in ${siteConfig.serviceArea.summary}. Request service through our Jobber work request form.`,
  path: "/pet-waste-cleanup",
  image: imageAssets.projects.petWastePickup,
});

export default function PetWasteCleanupPage() {
  return (
    <>
      <Section className="bg-sand/40 pt-14 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Pet waste cleanup</p>
            <h1 className="mt-2 font-display text-4xl text-evergreen-deep sm:text-5xl">Pet Waste Cleanup</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Keep your yard clean with scheduled pet waste pick-up from {siteConfig.name}. Choose a visit plan below,
              then send a request. Metro Mow Crew will follow up to confirm your property and start date.
            </p>
            <ButtonLink href={`#${FORM_SECTION_ID}`} className="mt-6">
              Request Pet Waste Service
            </ButtonLink>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={imageAssets.projects.petWastePickup}
              alt="Pet waste pick-up on a residential lawn"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Visit plans"
          description="These are the schedules Metro Mow Crew offers. Mention the plan you want when you submit the request form."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {petWastePlans.map((plan) => (
            <li key={plan.visits} className="rounded-xl border border-border bg-surface p-5 shadow-sm">
              <p className="font-display text-xl font-semibold text-evergreen-deep">{plan.visits}</p>
              <p className="mt-1 text-sm text-muted">{plan.schedule}</p>
              <p className="mt-4 font-display text-3xl text-brand-gold">{plan.price}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Prices are listed as provided by Metro Mow Crew. How you are billed (per visit, weekly, monthly, or other)
          is not specified on this page — the company will confirm when they follow up.
        </p>
        <ButtonLink href={`#${FORM_SECTION_ID}`} className="mt-6">
          Request Pet Waste Service
        </ButtonLink>
      </Section>

      <Section id={FORM_SECTION_ID} className="scroll-mt-24 bg-surface pb-20 pt-4 sm:scroll-mt-28">
        <SectionHeading
          title="Request pet waste service"
          description="This Jobber form sends a work request to Metro Mow Crew. Submitting does not automatically confirm service, set up recurring visits, or charge a card. The company will follow up about your estimate and schedule."
        />
        <div className="mt-8 min-w-0 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-6">
          <JobberWorkRequestEmbed />
        </div>
        <p className="mt-4 text-sm text-muted">
          Prefer to talk first?{" "}
          <Link href={siteConfig.phoneHref} className="font-semibold text-evergreen hover:underline">
            Call {siteConfig.phoneDisplay}
          </Link>{" "}
          or use{" "}
          <Link href={siteConfig.contactHref} className="font-semibold text-evergreen hover:underline">
            Contact Us
          </Link>{" "}
          for general questions (that form does not replace this Jobber request).
        </p>
      </Section>
    </>
  );
}