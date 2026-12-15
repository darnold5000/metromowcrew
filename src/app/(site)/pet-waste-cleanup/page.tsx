import Image from "next/image";
import Link from "next/link";

import { PetWasteJobberForms } from "@/components/pet-waste/pet-waste-jobber-forms";
import { PetWastePlanCards } from "@/components/pet-waste/pet-waste-plan-cards";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

const FORM_SECTION_ID = "pet-waste-request-forms";

export const metadata = createPageMetadata({
  title: "Pet Waste Cleanup",
  description: `Residential pet waste pickup from ${siteConfig.name} in ${siteConfig.serviceArea.summary}. Request service through our Jobber work request form.`,
  path: "/pet-waste-cleanup",
  image: imageAssets.projects.petWastePickup,
});

export default function PetWasteCleanupPage() {
  const showPetWasteJobberForms = true;

  return (
    <Section className="bg-sand/40 py-8 pt-12 sm:py-10 sm:pt-14">
      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Pet waste cleanup</p>
          <h1 className="mt-1 font-display text-3xl text-evergreen-deep sm:text-4xl">Pet Waste Cleanup</h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            Keep your yard clean with scheduled pet waste pick-up from {siteConfig.name}. Pick a visit plan and{" "}
            {showPetWasteJobberForms ? "submit the form for your plan" : "contact us to get started"}.
          </p>
          <PetWastePlanCards linkToForms={showPetWasteJobberForms} />
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="relative aspect-[16/10] max-h-44 w-full overflow-hidden rounded-xl sm:max-h-52">
            <Image
              src={imageAssets.projects.petWastePickup}
              alt="Pet waste pick-up on a residential lawn"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div id={FORM_SECTION_ID} className="scroll-mt-20">
            <h2 className="font-display text-2xl text-evergreen-deep sm:text-3xl">Request pet waste service</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {showPetWasteJobberForms
                ? "Each plan has its own Jobber request form. Submitting does not automatically confirm service, set up recurring visits, or charge a card. Metro Mow Crew will follow up about your estimate and schedule."
                : "Use our contact form to request pet waste service. We’ll follow up about your plan and schedule."}
            </p>
            {showPetWasteJobberForms ? (
              <PetWasteJobberForms />
            ) : (
              <ButtonLink href={siteConfig.contactHref} className="mt-4">
                {siteConfig.contactCta}
              </ButtonLink>
            )}
            <p className="mt-3 text-xs text-muted sm:text-sm">
              Prefer to talk first?{" "}
              <Link href={siteConfig.phoneHref} className="font-semibold text-evergreen hover:underline">
                Call {siteConfig.phoneDisplay}
              </Link>{" "}
              or{" "}
              <Link href={siteConfig.contactHref} className="font-semibold text-evergreen hover:underline">
                Contact Us
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}