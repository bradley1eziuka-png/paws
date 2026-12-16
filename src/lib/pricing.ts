// ───────────────────────────────────────────────────────────────────────────
// Confirmed pricing (owner-supplied). Only these numbers may appear on the
// site. Everything else (twice-weekly, one-time, same-day, emergency,
// off-site disposal) is quoted in a free estimate. Change a number here and
// every page updates.
// ───────────────────────────────────────────────────────────────────────────

export const PRICING = {
  /** Weekly recurring service, one dog, billed monthly. */
  weeklyOneDogMonthly: 100,
  /** Each additional dog on WEEKLY service only. */
  weeklyAdditionalDogMonthly: 10,
  /** Biweekly service, one dog, per visit. */
  biweeklyPerVisit: 40,
  /** Each additional dog on BIWEEKLY service, per visit. */
  biweeklyAdditionalDogPerVisit: 10,
  /** Monthly service, one dog, per visit. */
  monthlyPerVisit: 65,
  /** Each additional dog on MONTHLY service, per visit. */
  monthlyAdditionalDogPerVisit: 10,
  /** Initial spring cleanup, when required, is double the regular price. */
  springCleanupMultiplier: 2,
} as const;

export const money = (n: number) => `$${n}`;

const ladder = (base: number, extra: number) =>
  [1, 2, 3, 4].map((dogs) => ({ dogs, price: base + extra * (dogs - 1) }));

/** Weekly monthly price for 1–4 dogs: $100, $110, $120, $130. */
export const WEEKLY_LADDER = ladder(
  PRICING.weeklyOneDogMonthly,
  PRICING.weeklyAdditionalDogMonthly,
);
/** Biweekly per-visit price for 1–4 dogs: $40, $50, $60, $70. */
export const BIWEEKLY_LADDER = ladder(
  PRICING.biweeklyPerVisit,
  PRICING.biweeklyAdditionalDogPerVisit,
);
/** Monthly per-visit price for 1–4 dogs: $65, $75, $85, $95. */
export const MONTHLY_LADDER = ladder(PRICING.monthlyPerVisit, PRICING.monthlyAdditionalDogPerVisit);

/** Confirmed example: one dog, weekly service, spring cleanup required. */
export const SPRING_EXAMPLE_PRICE = PRICING.weeklyOneDogMonthly * PRICING.springCleanupMultiplier;

export const WEEKLY_PHRASE = `Weekly dog poop pickup starting at ${money(PRICING.weeklyOneDogMonthly)}/month.`;
export const BIWEEKLY_PHRASE = `Biweekly dog poop pickup starting at ${money(PRICING.biweeklyPerVisit)} per visit.`;
export const MONTHLY_PHRASE = `Monthly dog poop pickup starting at ${money(PRICING.monthlyPerVisit)} per visit.`;

/** One-line summary of every recurring plan, for FAQs and descriptions. */
export const RECURRING_PRICE_SUMMARY = `Weekly service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, biweekly service at ${money(PRICING.biweeklyPerVisit)} per visit and monthly service at ${money(PRICING.monthlyPerVisit)} per visit.`;

/** Additional-dog clarification covering all three recurring plans. */
export const ADDITIONAL_DOG_SUMMARY = `Each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month on weekly service and ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit on biweekly and monthly service.`;

// New-customer promotion. The headline is always "50% Off One Month of
// Weekly Dog Poop Pickup" (confirmed for weekly service only; biweekly, monthly and
// other plans are NOT eligible). The discount month depends on whether an initial spring
// cleanup is needed, so the terms must travel with every mention.
export const PROMO_HEADLINE = "50% Off One Month of Weekly Dog Poop Pickup";
export const PROMO_TERMS =
  "New customers only, on weekly dog poop pickup. Receive 50% off your first month when no initial spring cleanup is needed. If an initial spring cleanup is required, the discount applies to your second month.";
