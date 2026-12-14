import Image from "next/image";
import Link from "next/link";

import { JobberWorkRequestEmbed } from "@/components/forms/jobber-work-request-embed";
import { PetWastePlanCards } from "@/components/pet-waste/pet-waste-plan-cards";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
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
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-12">
          <div className="min-w-0">
            <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Pet waste cleanup</p>
            <h1 className="mt-2 font-display text-4xl text-evergreen-deep sm:text-5xl">Pet Waste Cleanup</h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Keep your yard clean with scheduled pet waste pick-up from {siteConfig.name}. Choose a visit plan and book
              when you are ready.
            </p>
            <PetWastePlanCards formHref={`#${FORM_SECTION_ID}`} />
          </div>
          <div className="relative aspect-[4/3] min-h-[14rem] overflow-hidden rounded-xl lg:sticky lg:top-24">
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