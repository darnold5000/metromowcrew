import Image from "next/image";
import Link from "next/link";

import { PetWasteJobberForms } from "@/components/pet-waste/pet-waste-jobber-forms";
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
  return (
    <Section className="bg-sand/40 pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-wide text-leaf">Pet waste cleanup</p>
          <h1 className="mt-2 font-display text-4xl text-evergreen-deep sm:text-5xl">Pet Waste Cleanup</h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            Scheduled yard pick-up from {siteConfig.name}. Choose a plan below and send a request. We’ll follow up to
            confirm your schedule.
          </p>
          <p className="mt-5 text-sm text-muted">
            Prefer to talk first?{" "}
            <Link href={siteConfig.phoneHref} className="font-semibold text-evergreen hover:underline">
              Call {siteConfig.phoneDisplay}
            </Link>
          </p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-md ring-1 ring-border">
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

      <div id={FORM_SECTION_ID} className="mt-14 scroll-mt-24">
        <h2 className="font-display text-2xl text-evergreen-deep sm:text-3xl">Choose a plan</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          Each plan uses its own request form. Submitting does not confirm service or charge a card.
        </p>
        <div className="mt-6">
          <PetWasteJobberForms />
        </div>
      </div>
    </Section>
  );
}
