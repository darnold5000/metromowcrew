import Image from "next/image";
import { ButtonLink } from "@/components/ui/button-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { imageAssets } from "@/config/assets";
import { aboutContent } from "@/data/about";
import { isQuoteFormPublic } from "@/config/jobber";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: `About ${siteConfig.legalName}`,
  description: `${siteConfig.legalName} — ${siteConfig.positioning}. ${siteConfig.tagline}`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section className="bg-sand/40 pt-16">
        <SectionHeading
          eyebrow="About"
          title={aboutContent.headline}
          description={aboutContent.intro}
        />
      </Section>
      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-5 text-base leading-relaxed text-muted">
            {aboutContent.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
            <Image
              src={imageAssets.about}
              alt={`Outdoor lawn care maintained by ${siteConfig.name}`}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>
      <Section className="bg-surface">
        <SectionHeading title="Mission & values" description={aboutContent.mission} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {aboutContent.values.map((value) => (
            <div key={value.title} className="border-t-2 border-leaf pt-4">
              <h3 className="font-display text-xl text-evergreen-deep">
                {value.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
      <Section>
        <SectionHeading
          title={siteConfig.tagline}
          description={siteConfig.serviceArea.note}
        />
        <ButtonLink
          href={isQuoteFormPublic() ? siteConfig.quoteHref : siteConfig.contactHref}
          className="mt-8"
        >
          {isQuoteFormPublic() ? siteConfig.estimateCta : siteConfig.contactCta}
        </ButtonLink>
      </Section>
    </>
  );
}
