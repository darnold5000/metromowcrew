import { isJobberWorkRequestEmbedPublic, isQuoteFormPublic } from "@/config/jobber";
import { siteConfig } from "@/config/site";
import { getActiveServices } from "@/data/services";

export type FaqItem = {
  question: string;
  answer: string;
};

const serviceNames = getActiveServices()
  .map((s) => s.name)
  .join(", ");

export const faqs: FaqItem[] = [
  {
    question: "What areas do you serve?",
    answer: `${siteConfig.name} serves ${siteConfig.serviceArea.summary}.`,
  },
  ...(isQuoteFormPublic()
    ? [
        {
          question: "How do I request an estimate?",
          answer: `Use ${siteConfig.estimateCta} for lawn work with an instant price estimate. Use ${siteConfig.contactCta} for general questions or to reach the owner. Don’t submit the same request on both forms.`,
        },
        {
          question: "What’s the difference between quote and contact?",
          answer: isJobberWorkRequestEmbedPublic()
            ? `${siteConfig.estimateCta} is the instant quote flow for mowing and related services. ${siteConfig.contactCta} is a Jobber work request for general questions and other needs. They use different forms in Jobber.`
            : `${siteConfig.estimateCta} is for service quotes in Jobber. ${siteConfig.contactCta} is the website inquiry form for questions. Jobber submissions are not copied into the contact form.`,
        },
      ]
    : [
        {
          question: "How do I request an estimate?",
          answer: `Use ${siteConfig.contactCta} or call ${siteConfig.phoneDisplay}. We’ll follow up with a quote.`,
        },
      ]),
  {
    question: "What services do you offer?",
    answer: `We offer ${serviceNames}.`,
  },
  {
    question: "Do you offer free estimates?",
    answer: isQuoteFormPublic()
      ? `Yes. ${siteConfig.estimateCta} is available for the services listed on this site.`
      : `Yes. ${siteConfig.contactCta} and we’ll follow up about the services listed on this site.`,
  },
];
