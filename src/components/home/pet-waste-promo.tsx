import Image from "next/image";

import { PetWastePlanCards } from "@/components/pet-waste/pet-waste-plan-cards";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";

const PET_FORM_HREF = "/pet-waste-cleanup#pet-waste-request-form";

export function PetWastePromo() {
  return (
    <Section className="bg-leaf-soft">
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="min-w-0">
          <SectionHeading title="Pet Waste Cleanup" />
          <PetWastePlanCards formHref={PET_FORM_HREF} />
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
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