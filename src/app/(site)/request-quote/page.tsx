import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FormChoice } from "@/components/forms/form-choice";
import { JobberRequestForm } from "@/components/forms/jobber-request-form";
import { YardQuoteEmbed } from "@/components/forms/yardquote-embed";
import { Section, SectionHeading } from "@/components/ui/section";
import {
  getJobberConfig,
  isQuoteFormPublic,
  isYardQuoteWidgetEnabled,
  jobberQuoteCopy,
  yardQuoteOrigin,
} from "@/config/jobber";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export function generateMetadata(): Metadata {
  if (!isQuoteFormPublic()) {
    return {
      title: "Free Lawn Care Quote",
      robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
    };
  }
  return createPageMetadata({
    title: "Free Lawn Care Quote",
    description: `${jobberQuoteCopy.headline} from ${siteConfig.legalName} for properties in ${siteConfig.serviceArea.summary}.`,
    path: "/request-quote",
  });
}

export default function RequestQuotePage() {
  if (!isQuoteFormPublic()) notFound();

  const widgetOn = isYardQuoteWidgetEnabled();
  const jobber = getJobberConfig();

  return (
    <>
      <Section className="bg-sand/40 pt-16">
        <SectionHeading
          eyebrow={jobberQuoteCopy.eyebrow}
          title={jobberQuoteCopy.headline}
          description={
            widgetOn
              ? jobberQuoteCopy.explanation
              : "Send the property details and the work you want. Barry gets the request in Jobber. For a general question, use Contact Us instead."
          }
        />
        <FormChoice active="quote" />
        {widgetOn ? (
          <p className="mt-6 max-w-2xl text-sm text-muted">{jobberQuoteCopy.addressNote}</p>
        ) : null}
      </Section>
      <Section className="pt-8 pb-28 lg:pb-20">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-8">
          {widgetOn ? (
            <YardQuoteEmbed origin={yardQuoteOrigin()} tenant="metro-mow" />
          ) : jobber.isLive ? (
            <JobberRequestForm embedSrc={jobber.embedSrc} requestUrl={jobber.requestUrl} />
          ) : (
            <p className="text-sm text-muted">
              Call {siteConfig.phoneDisplay} and Barry will quote the property.
            </p>
          )}
        </div>
      </Section>
    </>
  );
}
