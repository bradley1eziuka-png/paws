// ───────────────────────────────────────────────────────────────────────────
// Confirmed pricing (owner-supplied). Only these numbers may appear on the
// site. Everything else (twice-weekly, monthly-only, one-time, same-day,
// emergency, off-site disposal, additional dogs on biweekly) is quoted in a
// free estimate. Change a number here and every page updates.
// ───────────────────────────────────────────────────────────────────────────

export const PRICING = {
  /** Weekly recurring service, one dog, billed monthly. */
  weeklyOneDogMonthly: 100,
  /** Each additional dog on WEEKLY service only. */
  weeklyAdditionalDogMonthly: 10,
  /** Biweekly service, per visit. No additional-dog pricing is confirmed. */
  biweeklyPerVisit: 40,
  /** Initial spring cleanup, when required, is double the regular price. */
  springCleanupMultiplier: 2,
} as const;

export const money = (n: number) => `$${n}`;

/** Weekly monthly price for 1–4 dogs: $100, $110, $120, $130. */
export const WEEKLY_LADDER = [1, 2, 3, 4].map((dogs) => ({
  dogs,
  price: PRICING.weeklyOneDogMonthly + PRICING.weeklyAdditionalDogMonthly * (dogs - 1),
}));

/** Confirmed example: one dog, weekly service, spring cleanup required. */
export const SPRING_EXAMPLE_PRICE = PRICING.weeklyOneDogMonthly * PRICING.springCleanupMultiplier;

export const WEEKLY_PHRASE = `Weekly dog poop pickup starting at ${money(PRICING.weeklyOneDogMonthly)}/month.`;
export const BIWEEKLY_PHRASE = `Biweekly dog poop pickup starting at ${money(PRICING.biweeklyPerVisit)} per visit.`;

// New-customer promotion. The headline is always "50% Off One Month of
// Weekly Dog Poop Pickup" (confirmed for weekly service only; biweekly and other
// plans are NOT confirmed). The discount month depends on whether an initial spring
// cleanup is needed, so the terms must travel with every mention.
export const PROMO_HEADLINE = "50% Off One Month of Weekly Dog Poop Pickup";
export const PROMO_TERMS =
  "New customers only, on weekly dog poop pickup. Receive 50% off your first month when no initial spring cleanup is needed. If an initial spring cleanup is required, the discount applies to your second month.";
