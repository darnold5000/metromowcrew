import Image from "next/image";

import { PetWastePlanCards } from "@/components/pet-waste/pet-waste-plan-cards";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";

const PET_FORM_HREF = "/pet-waste-cleanup#pet-waste-request-form";

export function PetWastePromo() {
  return (
    <Section className="bg-leaf-soft py-12 sm:py-14">
      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="min-w-0">
          <SectionHeading title="Pet Waste Cleanup" />
          <PetWastePlanCards />
          <ButtonLink href={PET_FORM_HREF} className="mt-4 px-4 py-2 text-sm">
            Book now
          </ButtonLink>
        </div>
        <div className="relative aspect-[16/10] max-h-52 overflow-hidden rounded-xl">
          <Image
            src={imageAssets.projects.petWastePickup}
            alt="Pet waste pick-up on a residential lawn"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>
    </Section>
  );
}