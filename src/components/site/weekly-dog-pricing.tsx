import {
  ADDITIONAL_DOG_SUMMARY,
  BIWEEKLY_LADDER,
  MONTHLY_LADDER,
  money,
  PRICING,
  WEEKLY_LADDER,
} from "@/lib/pricing";
import { SectionHeading } from "./section-heading";
import { QuoteCta } from "./quote-cta";

// Confirmed recurring price by number of dogs, for the multi-dog page. Weekly
// is billed monthly; biweekly and monthly are charged per visit.
const PLANS = [
  { key: "weekly", label: "Weekly", unit: "/mo", ladder: WEEKLY_LADDER },
  { key: "biweekly", label: "Biweekly", unit: "/visit", ladder: BIWEEKLY_LADDER },
  { key: "monthly", label: "Monthly", unit: "/visit", ladder: MONTHLY_LADDER },
];

export function WeeklyDogPricing() {
  return (
    <div>
      <SectionHeading
        eyebrow="Multi-Dog Pricing"
        title="Pricing for Multi-Dog Households"
        description={`Weekly service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, biweekly at ${money(PRICING.biweeklyPerVisit)} per visit and monthly at ${money(PRICING.monthlyPerVisit)} per visit. ${ADDITIONAL_DOG_SUMMARY}`}
      />
      <div className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
        {PLANS.map((plan) => (
          <div
            key={plan.key}
            className="rounded-2xl border border-border bg-card p-5 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
          >
            <h3 className="text-center font-display text-lg font-extrabold text-primary">
              {plan.label}
            </h3>
            <dl className="mt-3 divide-y divide-border">
              {plan.ladder.map((row) => (
                <div key={row.dogs} className="flex items-baseline justify-between py-2">
                  <dt className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
                    {row.dogs} {row.dogs === 1 ? "Dog" : "Dogs"}
                  </dt>
                  <dd className="font-display text-2xl font-black text-primary">
                    {money(row.price)}
                    <span className="text-sm font-bold text-muted-foreground">{plan.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
        Weekly service is billed monthly; biweekly and monthly service are charged per visit.
        Twice-weekly and one-time service for multi-dog households are priced through a personalized
        free estimate.
      </p>
      <div className="mt-6 flex justify-center">
        <QuoteCta source="multidog-pricing" service="Weekly pickup" variant="lime" size="md">
          Get My Multi-Dog Estimate
        </QuoteCta>
      </div>
    </div>
  );
}
