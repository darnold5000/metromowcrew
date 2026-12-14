import { ButtonLink } from "@/components/ui/button-link";
import { petWastePlans } from "@/config/jobber-pet-waste";

export function PetWastePlanCards({ formHref }: { formHref: string }) {
  return (
    <ul className="mt-6 grid gap-4 sm:grid-cols-2">
      {petWastePlans.map((plan) => (
        <li key={plan.visits} className="rounded-xl border border-border bg-surface p-4 shadow-sm sm:p-5">
          <p className="font-display text-lg font-semibold text-evergreen-deep sm:text-xl">{plan.visits}</p>
          <p className="mt-1 text-sm text-muted">{plan.schedule}</p>
          <p className="mt-3 font-display text-2xl text-brand-gold sm:text-3xl">{plan.price}</p>
          <ButtonLink href={formHref} className="mt-4 w-full sm:w-auto">
            Book now
          </ButtonLink>
        </li>
      ))}
    </ul>
  );
}