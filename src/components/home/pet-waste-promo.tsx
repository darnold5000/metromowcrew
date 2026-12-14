import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
import { petWastePlans } from "@/config/jobber-pet-waste";

const PET_FORM_HREF = "/pet-waste-cleanup#pet-waste-request-form";

export function PetWastePromo() {
  return (
    <Section className="bg-leaf-soft">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl lg:order-2">
          <Image
            src={imageAssets.projects.petWastePickup}
            alt="Pet waste pick-up on a residential lawn"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="lg:order-1">
          <SectionHeading title="Pet Waste Cleanup" />
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {petWastePlans.map((plan) => (
              <li key={plan.visits} className="rounded-xl border border-border bg-surface p-4 shadow-sm">
                <p className="font-display text-lg font-semibold text-evergreen-deep">{plan.visits}</p>
                <p className="mt-1 text-sm text-muted">{plan.schedule}</p>
                <p className="mt-3 font-display text-2xl text-brand-gold">{plan.price}</p>
                <ButtonLink href={PET_FORM_HREF} className="mt-4 w-full sm:w-auto">
                  Book now
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}