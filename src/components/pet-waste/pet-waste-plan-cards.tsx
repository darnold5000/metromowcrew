import { petWastePlans } from "@/config/jobber-pet-waste";

export function PetWastePlanCards() {
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {petWastePlans.map((plan) => (
        <li key={plan.visits} className="rounded-xl border border-border bg-surface p-3 shadow-sm sm:p-4">
          <p className="font-display text-base font-semibold text-evergreen-deep sm:text-lg">{plan.visits}</p>
          <p className="mt-0.5 text-sm text-muted">{plan.schedule}</p>
          <p className="mt-2 font-display text-xl text-brand-gold sm:text-2xl">{plan.price}</p>
        </li>
      ))}
    </ul>
  );
}