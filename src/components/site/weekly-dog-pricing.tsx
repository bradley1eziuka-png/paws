import { money, PRICING, WEEKLY_LADDER } from "@/lib/pricing";
import { SectionHeading } from "./section-heading";
import { QuoteCta } from "./quote-cta";

// Confirmed weekly price by number of dogs. Applies to WEEKLY service only;
// biweekly additional-dog pricing has not been confirmed.
export function WeeklyDogPricing() {
  return (
    <div>
      <SectionHeading
        eyebrow="Multi-Dog Pricing"
        title="Weekly Pricing for Multi-Dog Households"
        description={`Weekly service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, and each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month.`}
      />
      <dl className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
        {WEEKLY_LADDER.map((row) => (
          <div
            key={row.dogs}
            className="rounded-2xl border border-border bg-card p-5 text-center shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
          >
            <dt className="text-xs font-extrabold uppercase tracking-[0.12em] text-muted-foreground">
              {row.dogs} {row.dogs === 1 ? "Dog" : "Dogs"}
            </dt>
            <dd className="mt-2 font-display text-3xl font-black text-primary">
              {money(row.price)}
              <span className="text-sm font-bold text-muted-foreground">/mo</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
        These prices apply to weekly recurring service, billed monthly. Biweekly, twice-weekly,
        monthly and one-time service for multi-dog households are priced through a personalized free
        estimate.
      </p>
      <div className="mt-6 flex justify-center">
        <QuoteCta source="multidog-pricing" service="Weekly pickup" variant="lime" size="md">
          Get My Multi-Dog Estimate
        </QuoteCta>
      </div>
    </div>
  );
}
