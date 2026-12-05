import { ArrowRight } from "lucide-react";

import { PROMO_HEADLINE, PROMO_TERMS } from "@/lib/pricing";
import { SectionHeading } from "./section-heading";
import { QuoteCta } from "./quote-cta";

const NOT_DISCOUNTED = "The discount applies to weekly service, not to an initial spring cleanup.";

// Full-width New Customer Special band. The terms are visible text directly
// under the button, never a tooltip. Copy comes from src/lib/pricing.ts so the
// conditions stay identical everywhere the offer is mentioned.
export function PromoSection({ source = "promo" }: { source?: string }) {
  return (
    <section id="offer" className="relative isolate scroll-mt-24 overflow-hidden bg-primary">
      <div
        className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-accent/15"
        aria-hidden
      />
      <div
        className="absolute -bottom-28 -left-16 -z-10 size-64 rounded-full bg-accent/10"
        aria-hidden
      />
      <div className="mx-auto max-w-3xl px-6 py-16 text-center sm:py-20">
        <SectionHeading
          light
          eyebrow="New Customer Special"
          title="Get 50% Off One Month of Weekly Dog Poop Pickup"
          description="Getting started with Paws & Pickup is easy. Sign up for weekly dog poop pickup and enjoy 50% off one month of service, with no contracts and the freedom to cancel anytime."
        />
        <div className="mt-8 flex justify-center">
          <QuoteCta source={`${source}-offer`} variant="lime" size="lg">
            Claim My Offer
            <ArrowRight className="size-4" />
          </QuoteCta>
        </div>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/85">
          <strong className="font-extrabold text-white">{PROMO_HEADLINE}.</strong> {PROMO_TERMS}{" "}
          {NOT_DISCOUNTED}
        </p>
      </div>
    </section>
  );
}

// Compact version for pages that already show pricing (city pages, multi-dog).
// Carries the full terms so the offer is never advertised without them.
export function PromoCallout({ source = "promo-callout" }: { source?: string }) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border-2 border-accent bg-primary p-6 text-center sm:p-8">
      <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-accent">
        New Customer Special
      </p>
      <h3 className="mt-2 font-display text-2xl font-black tracking-tight text-white">
        {PROMO_HEADLINE}
      </h3>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/85">
        {PROMO_TERMS} {NOT_DISCOUNTED}
      </p>
      <QuoteCta source={source} variant="lime" size="md" className="mt-5">
        Claim My Offer
        <ArrowRight className="size-4" />
      </QuoteCta>
    </div>
  );
}
