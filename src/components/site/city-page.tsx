import { ArrowRight, Check, MapPin, Phone } from "lucide-react";

import { CITY_PAGES, type CityPageData } from "@/lib/cities";
import { money, PRICING } from "@/lib/pricing";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SEASON } from "@/lib/season";
import { SPRING_PATH } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { FaqList } from "./faq";
import { FinalCta } from "./final-cta";
import { PageHero } from "./page-hero";
import { PricingSection } from "./pricing-section";
import { PromoCallout } from "./promo-section";
import { QuoteCta } from "./quote-cta";
import { QuoteSection } from "./quote-section";
import { SeasonNotice } from "./season-notice";
import { SectionHeading } from "./section-heading";

const SERVICE_LINKS = [
  {
    label: "Recurring Dog Poop Pickup",
    href: "/services/recurring-pet-waste-removal",
    body: "Weekly, biweekly, monthly or twice-weekly visits.",
  },
  {
    label: "Spring Dog Poop Cleanup",
    href: SPRING_PATH,
    body: "After-winter cleanup of accumulated waste.",
  },
  {
    label: "One-Time Yard Cleanup",
    href: "/services/one-time-yard-cleanup",
    body: "A single visit to catch up or prep for guests.",
  },
  {
    label: "Multi-Dog Household Cleanup",
    href: "/services/multi-dog-cleanup",
    body: "Weekly pricing that adds $10/month per extra dog.",
  },
  {
    label: "Full Property Cleanup",
    href: "/services/full-property-cleanup",
    body: "Front, back and side yards in one plan.",
  },
];

// Confirmed business policies only; nothing city-specific is claimed beyond
// the service area itself.
const AT_A_GLANCE = [
  `Weekly pickup from ${money(PRICING.weeklyOneDogMonthly)}/month, biweekly from ${money(PRICING.biweeklyPerVisit)}/visit, monthly from ${money(PRICING.monthlyPerVisit)}/visit`,
  "Free estimates, no contracts, cancel anytime",
  "You don't need to be home for a yard estimate",
  "Arrival and completion text notifications",
  "Waste normally goes in your trash bin; off-site removal costs extra",
  "Spring cleanup available for accumulated winter waste",
];

// One template for the five city pages. What changes per city (intro, local
// notes with sources, FAQs, metadata) lives in src/lib/cities.ts; pricing, the
// offer and the estimate form are shared components. Wrap in
// <SiteLayout formOnPage> so every estimate button scrolls to the form below.
export function CityPage({ city }: { city: CityPageData }) {
  const others = CITY_PAGES.filter((c) => c.slug !== city.slug);
  return (
    <>
      <PageHero
        eyebrow={city.eyebrow}
        title={city.h1}
        description={city.heroDescription}
        image={city.image}
        alt={city.imageAlt}
      >
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <QuoteCta source={`city-${city.slug}-hero`} variant="lime" size="lg">
            Get My Free Estimate
            <ArrowRight className="size-4" />
          </QuoteCta>
          <a
            href={BUSINESS_PHONE_TEL}
            data-cta-source={`city-${city.slug}-hero-call`}
            className={ctaButton({ variant: "outlineLight", size: "lg" })}
          >
            <Phone className="size-4" />
            Call {BUSINESS_PHONE}
          </a>
        </div>
        <SeasonNotice />
      </PageHero>

      {/* Introduction + local notes */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow={`${city.name}, MI`}
              title={`Dog Poop Removal for ${city.name} Homeowners`}
            />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {city.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <aside
            aria-label={`Service details for ${city.name}`}
            className="self-start rounded-3xl border border-border bg-secondary p-6 sm:p-8"
          >
            <h3 className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-primary">
              <MapPin className="size-5 text-link" aria-hidden />
              Service in {city.name} at a Glance
            </h3>
            <ul className="mt-5 space-y-3">
              {AT_A_GLANCE.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  <Check className="mt-1 size-4 shrink-0 text-link" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading
            eyebrow="Services"
            title={`Cleanup Options for ${city.name} Households`}
            description="Pick the service that fits your yard. Every option starts with a free estimate."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-link/50"
                >
                  <span className="font-display text-base font-extrabold tracking-tight text-primary">
                    {l.label}
                  </span>
                  <span className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {l.body}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-extrabold text-link">
                    Learn more <ArrowRight className="size-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PricingSection
        source={`city-${city.slug}-pricing`}
        title={`Dog Poop Removal Pricing for ${city.name} Homes`}
        offerHref="#offer"
      />

      <section id="offer" className="section-pad scroll-mt-24 bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <PromoCallout source={`city-${city.slug}-promo`} />
        </div>
      </section>

      {/* Estimate process */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow="How It Works" title={`How Your ${city.name} Estimate Works`} />
          <ol className="mt-10 space-y-5">
            {[
              {
                t: "Send your request",
                d: `Use the form below with your ${city.name} address or ZIP code, how many dogs you have and the service you're interested in. Email is optional.`,
              },
              {
                t: "We assess your yard",
                d: "You don't need to be home for the yard estimate. We'll discuss the right frequency and, if winter waste has built up, whether an initial spring cleanup is needed and what it costs.",
              },
              {
                t: SEASON.offseason ? "Plan your spring start" : "Get on the schedule",
                d: SEASON.offseason
                  ? `Regular service resumes in ${SEASON.reopeningMonth}, and advance booking inquiries are welcome now. We'll be in touch to talk about timing.`
                  : "We'll be in touch to talk through timing and set up your visits.",
              },
            ].map((step, i) => (
              <li key={step.t} className="flex gap-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-accent font-display text-lg font-black text-primary">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold tracking-tight text-primary">
                    {step.t}
                  </h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                    {step.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${city.name} Dog Poop Removal FAQ`}
          />
          <FaqList faqs={city.faqs} />
        </div>
      </section>

      {/* Other areas */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            eyebrow="Also Serving"
            title="More Communities We Serve"
            description="Paws & Pickup is based in Clinton Township and serves homes across Macomb County and nearby Wayne County communities."
          />
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {others.map((c) => (
              <li key={c.slug}>
                <a
                  href={c.path}
                  className="inline-flex rounded-full border border-border bg-card px-5 py-2.5 text-sm font-bold text-primary transition-colors hover:border-link/50"
                >
                  {c.name}, MI
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted-foreground">
            See every community on our{" "}
            <a href="/service-areas" className="font-bold text-link underline underline-offset-4">
              service areas
            </a>{" "}
            page.
          </p>
        </div>
      </section>

      <FinalCta />
      <QuoteSection />
    </>
  );
}
