import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { SiteLayout } from "@/components/site/site-layout";
import { ServiceAreas } from "@/components/site/service-areas";
import { FinalCta } from "@/components/site/final-cta";
import { SectionHeading } from "@/components/site/section-heading";
import { ctaButton } from "@/components/site/buttons";
import { SERVICE_LIST, SPRING_PATH } from "@/lib/services-data";
import { CITY_PAGES } from "@/lib/cities";
import { SEASON } from "@/lib/season";
import { QuoteCta } from "@/components/site/quote-cta";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { breadcrumbJsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas/")({
  head: () =>
    pageHead({
      title: "Pet Waste Removal in Macomb County, MI | Paws & Pickup",
      description:
        "Dog poop removal in Clinton Township, Warren, Roseville, Fraser, Eastpointe, Sterling Heights and nearby Macomb and Wayne County communities. Free estimates.",
      path: "/service-areas",
      jsonLd: [breadcrumbJsonLd([{ name: "Service Areas", path: "/service-areas" }])],
    }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <SiteLayout>
      <section id="top" className="bg-primary pb-16 pt-36 text-center sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            as="h1"
            light
            eyebrow="Where We Work"
            title="Dog Poop Removal Across Macomb County & Surrounding Areas"
            description="Paws & Pickup is a locally owned pooper scooper service based in Clinton Township. We provide recurring dog poop pickup and one-time yard cleanups for homeowners across Macomb County and nearby communities."
          />
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <QuoteCta source="areas-hero" variant="lime" size="lg">
              Get My Free Estimate
              <ArrowRight className="size-4" />
            </QuoteCta>
            <a
              href={BUSINESS_PHONE_TEL}
              className={ctaButton({ variant: "outlineLight", size: "lg" })}
            >
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </section>

      <ServiceAreas />

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Coverage"
            title="What's Available Across Our Service Area"
            description="The same services are offered throughout the communities listed above."
          />
          <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Recurring service is available weekly, twice-weekly, biweekly or monthly, and one-time
              cleanups are available if you only need a single visit. Households with several dogs
              and larger properties are welcome too.
            </p>
            <p>
              {SEASON.offseason
                ? `Paws & Pickup is closed for winter and resumes regular service in ${SEASON.reopeningMonth}. Advance booking inquiries are welcome, and same-day and emergency cleanups are unavailable until we reopen. After that, same-day cleanup is subject to scheduling availability, so call ${BUSINESS_PHONE} before counting on it.`
                : `Same-day cleanup is subject to scheduling availability throughout the service area. Call ${BUSINESS_PHONE} to check what's possible before counting on it.`}
            </p>
            <p>
              Need an after-winter cleanup? Our{" "}
              <a href={SPRING_PATH} className="font-bold text-link underline underline-offset-4">
                spring dog poop cleanup
              </a>{" "}
              page explains how it works and what it costs.
            </p>
            <p>
              Not sure whether your address is covered, or live in a neighboring community that
              isn't listed? Call or send a free estimate request and we'll let you know.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            eyebrow="Local Pages"
            title="Dog Poop Removal by City"
            description="Cities where Paws & Pickup currently has customers each have their own page with local details, pricing and a free estimate form."
          />
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
            {CITY_PAGES.map((c) => (
              <li key={c.slug}>
                <a
                  href={c.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 font-bold text-primary transition-colors hover:border-link/50"
                >
                  <span>
                    {c.name}, MI
                    <span className="block text-xs font-medium text-muted-foreground">
                      {c.county}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-link" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            eyebrow="Our Services"
            title="Explore Our Pet Waste Removal Services"
            description="Choose recurring pickup, a one-time cleanup or something in between."
          />
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {SERVICE_LIST.map((s) => (
              <li key={s.slug}>
                <a
                  href={s.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 font-bold text-primary transition-colors hover:border-link/50"
                >
                  {s.title}
                  <ArrowRight className="size-4 shrink-0 text-link" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </SiteLayout>
  );
}
