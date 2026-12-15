import Link from "next/link";

import { petWastePlans } from "@/config/jobber-pet-waste";

type PetWastePlanCardsProps = {
  /** When set, each card links to the matching Jobber form section on the pet waste page. */
  linkToForms?: boolean;
};

export function PetWastePlanCards({ linkToForms = false }: PetWastePlanCardsProps) {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {petWastePlans.map((plan) => (
        <li key={plan.visits} className="rounded-xl border border-border bg-surface p-3 shadow-sm sm:p-4">
          <p className="font-display text-base font-semibold text-evergreen-deep sm:text-lg">{plan.visits}</p>
          <p className="mt-0.5 text-sm text-muted">{plan.schedule}</p>
          <p className="mt-2 font-display text-xl text-brand-gold sm:text-2xl">{plan.price}</p>
          {linkToForms ? (
            <Link
              href={`#${plan.formSectionId}`}
              className="mt-3 inline-block text-sm font-semibold text-evergreen underline-offset-4 hover:underline"
            >
              Request this plan
            </Link>
          ) : null}
        </li>
      ))}
    </ul>
  );
}