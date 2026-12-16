import { Check, Info } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import {
  ADDITIONAL_DOG_SUMMARY,
  BIWEEKLY_LADDER,
  MONTHLY_LADDER,
  money,
  PRICING,
  SPRING_EXAMPLE_PRICE,
  WEEKLY_LADDER,
} from "@/lib/pricing";
import { SPRING_PATH } from "@/lib/services-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";
import { QuoteCta } from "./quote-cta";

type Card = {
  key: string;
  title: string;
  price: string;
  unit?: string;
  lead?: string;
  support: string;
  features: string[];
  cta: string;
  service: string;
  featured?: boolean;
  /** Price by number of dogs, shown as a compact row. */
  ladder?: { dogs: number; price: number }[];
  ladderLabel?: string;
};

const CARDS: Card[] = [
  {
    key: "weekly",
    title: "Weekly Cleanup",
    price: money(PRICING.weeklyOneDogMonthly),
    unit: "/month",
    lead: "Starting at",
    support: `Starting price for one dog. Each additional dog is ${money(PRICING.weeklyAdditionalDogMonthly)}/month.`,
    features: [
      "Weekly yard cleanup",
      "Billed monthly",
      "Equipment cleaned between uses",
      "Arrival and completion text notifications",
      "No contracts",
      "Cancel anytime",
    ],
    cta: "Get My Weekly Service Estimate",
    service: "Weekly pickup",
    featured: true,
    ladder: WEEKLY_LADDER,
    ladderLabel: "Weekly price per month by number of dogs",
  },
  {
    key: "biweekly",
    title: "Biweekly Cleanup",
    price: money(PRICING.biweeklyPerVisit),
    unit: "/visit",
    lead: "Starting at",
    support: `Starting price for one dog. Each additional dog is ${money(PRICING.biweeklyAdditionalDogPerVisit)}/visit.`,
    features: [
      "Cleanup every other week",
      "Equipment cleaned between uses",
      "Arrival and completion text notifications",
      "No contracts",
    ],
    cta: "Get My Biweekly Estimate",
    service: "Biweekly pickup",
    ladder: BIWEEKLY_LADDER,
    ladderLabel: "Biweekly price per visit by number of dogs",
  },
  {
    key: "monthly",
    title: "Monthly Cleanup",
    price: money(PRICING.monthlyPerVisit),
    unit: "/visit",
    lead: "Starting at",
    support: `Starting price for one dog. Each additional dog is ${money(PRICING.monthlyAdditionalDogPerVisit)}/visit.`,
    features: [
      "Monthly dog poop removal",
      "Flexible, occasional help",
      "Arrival and completion text notifications",
      "No contracts",
    ],
    cta: "Get My Monthly Estimate",
    service: "Monthly pickup",
    ladder: MONTHLY_LADDER,
    ladderLabel: "Monthly price per visit by number of dogs",
  },
];

// Reusable pricing block (homepage, recurring service page, city pages). Only
// owner-confirmed prices appear here; see src/lib/pricing.ts. `source` is
// prefixed onto each CTA's data-cta-source for future analytics.
export function PricingSection({
  source,
  title = "Simple, Affordable Dog Poop Removal Pricing",
  eyebrow = "Pricing",
  offerHref = "/#offer",
}: {
  source: string;
  title?: string;
  eyebrow?: string;
  /** Where "promotional terms" points; use "#offer" when the page has the promo. */
  offerHref?: string;
}) {
  return (
    <section id="pricing" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description="Choose a cleanup schedule that works for your household. Enjoy transparent pricing, free estimates and recurring service without long-term contracts."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-7">
          {CARDS.map((card) => (
            <article
              key={card.key}
              className={cn(
                "relative flex flex-col rounded-3xl border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]",
                card.featured
                  ? "border-2 border-primary shadow-[0_30px_60px_-30px_rgba(16,57,31,0.55)] pt-10 lg:-my-3 lg:pb-10 lg:pt-12"
                  : "border-border",
              )}
            >
              {card.featured && (
                <p className="absolute -top-3.5 left-1/2 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full bg-accent px-4 py-1.5 text-center text-[0.68rem] font-extrabold uppercase leading-tight tracking-[0.12em] text-primary shadow-sm">
                  Recommended for Regular Maintenance
                </p>
              )}
              <h3 className="font-display text-xl font-extrabold tracking-tight text-primary">
                {card.title}
              </h3>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                {card.lead ?? " "}
              </p>
              <p className="font-display font-black leading-none text-primary">
                <span className={card.unit ? "text-5xl" : "text-4xl"}>{card.price}</span>
                {card.unit && (
                  <span className="ml-1 text-lg font-bold text-muted-foreground">{card.unit}</span>
                )}
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
                {card.support}
              </p>

              {card.ladder && (
                <dl
                  aria-label={card.ladderLabel}
                  className="mt-4 grid grid-cols-4 gap-1 rounded-xl bg-secondary p-2 text-center"
                >
                  {card.ladder.map((row) => (
                    <div key={row.dogs} className="py-1">
                      <dt className="text-[0.65rem] font-bold uppercase tracking-wide text-muted-foreground">
                        {row.dogs} {row.dogs === 1 ? "dog" : "dogs"}
                      </dt>
                      <dd className="font-display text-base font-extrabold text-primary">
                        {money(row.price)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <ul className="mt-6 flex-1 space-y-2.5">
                {card.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[0.95rem] text-foreground">
                    <Check className="mt-0.5 size-4.5 shrink-0 text-link" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>

              <QuoteCta
                source={`${source}-${card.key}`}
                service={card.service}
                variant={card.featured ? "lime" : "solid"}
                size="md"
                className="mt-8 w-full text-center"
              >
                {card.cta}
              </QuoteCta>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-4 rounded-2xl border border-border bg-card p-6 text-center sm:flex-row sm:text-left">
          <div className="flex-1">
            <h3 className="font-display text-base font-extrabold tracking-tight text-primary">
              Need Something Else?
            </h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
              Twice-weekly service, one-time cleanups, spring cleanups and larger projects are
              available through a personalized free estimate.
            </p>
          </div>
          <QuoteCta
            source={`${source}-custom`}
            service="Other / Not sure"
            variant="solid"
            size="md"
            className="w-full shrink-0 text-center sm:w-auto"
          >
            Request My Free Estimate
          </QuoteCta>
        </div>

        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-border bg-card p-6">
          <h3 className="flex items-center gap-2 font-display text-base font-extrabold tracking-tight text-primary">
            <Info className="size-4.5 text-link" aria-hidden />
            Good to Know About Pricing
          </h3>
          <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">
            <li>
              <strong className="text-foreground">Initial spring cleanup.</strong> Accumulated
              winter waste may call for an initial spring cleanup. We assess your yard during the
              free estimate to determine whether one is needed. When it is, the charge is double the
              regular price; for a one-dog household on weekly service that would be{" "}
              {money(SPRING_EXAMPLE_PRICE)}. See{" "}
              <a href={SPRING_PATH} className="font-bold text-link underline underline-offset-4">
                how spring cleanup works
              </a>
              .
            </li>
            <li>
              <strong className="text-foreground">Waste removal.</strong> Collected waste is
              normally placed in your trash bin. Off-site waste removal is available for an
              additional fee.
            </li>
            <li>
              <strong className="text-foreground">How pricing works.</strong> Weekly pricing is
              billed monthly; biweekly and monthly pricing is charged per visit.{" "}
              {ADDITIONAL_DOG_SUMMARY} Twice-weekly and one-time service is priced in your free
              estimate.
            </li>
            <li>
              <strong className="text-foreground">New customers.</strong>{" "}
              <a href={offerHref} className="font-bold text-link underline underline-offset-4">
                Promotional terms apply
              </a>{" "}
              to the 50% off one month of weekly pickup offer, which is for new weekly customers
              only.
            </li>
          </ul>
          <p className="mt-5 text-sm text-muted-foreground">
            Questions about pricing? Call{" "}
            <a href={BUSINESS_PHONE_TEL} className="font-bold text-primary hover:text-link">
              {BUSINESS_PHONE}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
