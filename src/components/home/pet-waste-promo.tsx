import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
import { petWastePlans } from "@/config/jobber-pet-waste";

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
          <SectionHeading
            eyebrow="New"
            title="Pet Waste Cleanup"
            description="Scheduled pick-up for residential yards. Request service online — Metro Mow Crew follows up to confirm."
          />
          <ul className="mt-6 space-y-3 text-sm text-muted">
            {petWastePlans.map((plan) => (
              <li key={plan.visits} className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold text-evergreen">{plan.visits}</span>
                <span>({plan.schedule})</span>
                <span className="font-display text-lg text-brand-gold">{plan.price}</span>
              </li>
            ))}
          </ul>
          <ButtonLink href="/pet-waste-cleanup#pet-waste-request-form" className="mt-6">
            Request Pet Waste Service
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}