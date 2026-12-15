"use client";

import { JobberWorkRequestEmbed } from "@/components/forms/jobber-work-request-embed";
import { petWastePlans } from "@/config/jobber-pet-waste";

export function PetWasteJobberForms() {
  return (
    <div className="mt-4 space-y-8">
      {petWastePlans.map((plan) => (
        <section
          key={plan.formSectionId}
          id={plan.formSectionId}
          className="scroll-mt-24 min-w-0 rounded-2xl border border-border bg-white p-3 shadow-sm sm:p-4"
        >
          <h3 className="font-display text-lg text-evergreen-deep sm:text-xl">{plan.visits}</h3>
          <p className="mt-1 text-sm text-muted">
            {plan.schedule} · {plan.price}
          </p>
          <div className="mt-3">
            <JobberWorkRequestEmbed clientHubId={plan.jobber.clientHubId} formUrl={plan.jobber.formUrl} />
          </div>
        </section>
      ))}
    </div>
  );
}