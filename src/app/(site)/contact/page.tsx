import { ContactForm } from "@/components/forms/contact-form";
import { FormChoice } from "@/components/forms/form-choice";
import { JobberWorkRequestEmbed } from "@/components/forms/jobber-work-request-embed";
import { METRO_MOW_GENERAL_JOBBER } from "@/config/jobber-pet-waste";
import { Section, SectionHeading } from "@/components/ui/section";
import { isJobberWorkRequestEmbedPublic, isQuoteFormPublic } from "@/config/jobber";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";
import { MapPin, Phone } from "lucide-react";

export const metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${siteConfig.legalName} at ${siteConfig.phoneDisplay}. Serving ${siteConfig.serviceArea.summary}.`,
  path: "/contact",
});

export default function ContactPage() {
  const jobberEmbed = isJobberWorkRequestEmbedPublic();

  return (
    <>
      <Section className="bg-sand/40 pt-16">
        <SectionHeading
          eyebrow={siteConfig.contactCta}
          title="Questions or a conversation with the owner"
          description={
            isQuoteFormPublic()
              ? jobberEmbed
                ? "Submit a general work request here. For mowing, mulching, aeration, or a clean-up quote with an instant price, use Get a Free Quote."
                : "Send a message or call us. For mowing, mulching, aeration, or a clean-up quote with an instant price, use Get a Free Quote."
              : "Submit a request or question below. We’ll follow up soon."
          }
        />
        <FormChoice active="contact" />
      </Section>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <a
              href={siteConfig.phoneHref}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-5 hover:bg-leaf-soft"
            >
              <Phone className="mt-0.5 size-5 text-leaf" aria-hidden />
              <div>
                <p className="font-semibold text-evergreen">Call or text</p>
                <p className="mt-1 text-muted">{siteConfig.phoneDisplay}</p>
              </div>
            </a>
            <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-5">
              <MapPin className="mt-0.5 size-5 text-leaf" aria-hidden />
              <div>
                <p className="font-semibold text-evergreen">Serving</p>
                <p className="mt-1 text-muted">
                  {siteConfig.serviceArea.cities.join(" • ")}
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-display text-2xl text-evergreen-deep">
              {jobberEmbed ? "Send a request" : "Send a message"}
            </h2>
            <p className="mt-2 text-sm text-muted">
              {jobberEmbed
                ? "This form goes to Metro Mow Crew in Jobber. Barry or the team will follow up."
                : isQuoteFormPublic()
                  ? "This form notifies our team. It does not create a Jobber quote request."
                  : "This form notifies our team. We’ll follow up about your lawn or your question."}
            </p>
            <div className="mt-6">
              {jobberEmbed ? (
                <JobberWorkRequestEmbed
                  clientHubId={METRO_MOW_GENERAL_JOBBER.clientHubId}
                  formUrl={METRO_MOW_GENERAL_JOBBER.formUrl}
                />
              ) : (
                <ContactForm />
              )}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
