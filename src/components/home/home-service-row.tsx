import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { siteConfig } from "@/config/site";
import { getHomeFeaturedServices } from "@/data/services";

function bookHref(serviceSlug: string): string {
  if (serviceSlug === "pet-waste-pickup") return siteConfig.petWasteBookHref;
  if (serviceSlug === "lawn-mowing") return siteConfig.weeklyMowingBookHref;
  return siteConfig.contactHref;
}

export function HomeServiceRow() {
  const services = getHomeFeaturedServices();

  return (
    <section className="bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-center font-display text-3xl font-semibold text-evergreen-deep sm:text-4xl">
          Lawn Care &amp; Landscaping{" "}
          <span className="text-brand-gold">Services</span>
        </h2>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.slug} className="flex min-w-0 flex-col items-center text-center">
              <Link
                href={`/services/${service.slug}`}
                className="group flex w-full flex-col items-center"
              >
                <div className="relative aspect-[4/5] w-full max-w-[11rem] overflow-hidden rounded-2xl bg-sand shadow-md ring-1 ring-border transition group-hover:-translate-y-0.5 group-hover:shadow-lg sm:max-w-none">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover object-center transition duration-300 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 40vw, 20vw"
                  />
                </div>
                <p className="mt-3 font-display text-base font-semibold text-evergreen-deep group-hover:text-leaf sm:text-lg">
                  {service.name}
                </p>
              </Link>
              <ButtonLink href={bookHref(service.slug)} variant="secondary" className="mt-2 px-3 py-1.5 text-xs">
                Book now
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}