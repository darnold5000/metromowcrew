"use client";

import { JobberWorkRequestEmbed } from "@/components/forms/jobber-work-request-embed";
import { petWastePlans } from "@/config/jobber-pet-waste";

export function PetWasteJobberForms() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-2">
      {petWastePlans.map((plan) => (
        <section
          key={plan.formSectionId}
          id={plan.formSectionId}
          className="flex h-full scroll-mt-24 min-w-0 flex-col rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <h3 className="font-display text-xl text-evergreen-deep sm:text-2xl">{plan.visits}</h3>
              <p className="mt-1 text-sm text-muted">{plan.schedule}</p>
            </div>
            <p className="font-display text-3xl text-brand-gold">{plan.price}</p>
          </div>
          <div className="mt-4 flex-1">
            <JobberWorkRequestEmbed clientHubId={plan.jobber.clientHubId} formUrl={plan.jobber.formUrl} />
          </div>
        </section>
      ))}
    </div>
  );
}
