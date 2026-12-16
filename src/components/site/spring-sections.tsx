import { ArrowRight } from "lucide-react";

import { money, PRICING, PROMO_TERMS, SPRING_EXAMPLE_PRICE } from "@/lib/pricing";
import { SEASON } from "@/lib/season";
import { SPRING_OPTION } from "@/lib/services-data";
import { SPRING_RESERVE_TEXT } from "@/lib/spring-data";
import { SectionHeading } from "./section-heading";
import { QuoteCta } from "./quote-cta";

// Spring cleanup page sections that sit between the coverage block and FAQs:
// how pricing works, the recurring-service offer, and reserving a spot.
export function SpringSections() {
  return (
    <>
      <section id="spring-pricing" className="section-pad scroll-mt-24 bg-background">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Pricing"
            title="How Spring Cleanup Pricing Works"
            description="No guessing and no surprises: we assess your yard first, then explain the price before you commit."
          />
          <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Not every yard needs a spring cleanup. During your free estimate we look at how much
              waste has accumulated and decide whether an initial spring cleanup is required. When
              it is, the charge is double the applicable regular price.
            </p>
          </div>
          <div className="mt-8 rounded-2xl border-2 border-primary bg-card p-6 shadow-[0_20px_45px_-28px_rgba(16,57,31,0.45)]">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-link">Example</p>
            <p className="mt-2 text-lg font-bold leading-snug text-primary">
              For a one-dog household receiving weekly service at{" "}
              {money(PRICING.weeklyOneDogMonthly)} per month, an initial spring cleanup would cost{" "}
              {money(SPRING_EXAMPLE_PRICE)} when required.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              This is one example, not a flat rate. Your price depends on your regular service and
              what your yard needs, and you receive a free estimate before committing. Off-site
              waste removal is available for an additional fee.
            </p>
          </div>
        </div>
      </section>

      <section id="spring-offer" className="section-pad scroll-mt-24 bg-secondary">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="New Customer Special"
            title="Save on Weekly Service"
            description="Pair your spring cleanup with weekly pickup and keep waste from building up again."
          />
          <div className="mt-8 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              New customers receive{" "}
              <strong className="text-primary">50% off one month of weekly dog poop pickup</strong>.
              If your yard has been maintained and doesn't need an initial spring cleanup, the
              discount applies to your first month of weekly service. If an initial spring cleanup
              is required, the discount applies to your second month. The spring cleanup itself is
              not discounted.
            </p>
            <p>
              Weekly service starts at {money(PRICING.weeklyOneDogMonthly)} per month for one dog
              (each additional dog adds {money(PRICING.weeklyAdditionalDogMonthly)}), biweekly
              starts at {money(PRICING.biweeklyPerVisit)} per visit, monthly starts at{" "}
              {money(PRICING.monthlyPerVisit)} per visit, and there are no contracts.
            </p>
          </div>
          <p className="mt-6 rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">Promotional terms:</strong> {PROMO_TERMS}
          </p>
        </div>
      </section>

      <section id="spring-reserve" className="section-pad scroll-mt-24 bg-background">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <SectionHeading
            eyebrow={SEASON.offseason ? "Advance Booking" : "Get Started"}
            title="Plan Your Spring Cleanup"
            description={`${SPRING_RESERVE_TEXT} Send a free estimate request and choose “${SPRING_OPTION}” so we know you're planning ahead.`}
          />
          <p className="mx-auto mt-5 max-w-xl text-sm text-muted-foreground">
            Submitting the form is an estimate inquiry. It doesn't confirm or reserve an
            appointment.
          </p>
          <div className="mt-8 flex justify-center">
            <QuoteCta source="spring-reserve" service={SPRING_OPTION} variant="lime" size="lg">
              {SEASON.ctaLabel}
              <ArrowRight className="size-4" />
            </QuoteCta>
          </div>
        </div>
      </section>
    </>
  );
}
