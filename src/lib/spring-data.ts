// ───────────────────────────────────────────────────────────────────────────
// Spring dog poop cleanup landing page content (/services/spring-dog-poop-cleanup).
//
// Evergreen URL (no year). The seasonal wording ("regular service resumes in
// March 2027") comes from src/lib/season.ts, so nothing here needs rewriting
// when the business reopens. Only owner-confirmed pricing is used: the spring
// cleanup is double the applicable regular price when it is needed, and the
// owner decides during the free estimate; the one-dog $200 figure is the only
// example published. Do not add a price table.
// ───────────────────────────────────────────────────────────────────────────
import { money, PRICING, SPRING_EXAMPLE_PRICE } from "./pricing";
import { SEASON } from "./season";
import { IMAGES } from "./site-images";
import { IMAGE_ALTS, SPRING_OPTION, SPRING_PATH, type ServiceConfig } from "./services-data";

const reserveWhen = SEASON.offseason
  ? `Regular service resumes in ${SEASON.reopeningMonth}${SEASON.advanceBooking ? ", and advance booking inquiries are welcome" : ""}.`
  : "Request your free estimate and we'll be in touch to talk through timing.";

export const SPRING_SERVICE: ServiceConfig = {
  key: "spring",
  slug: "spring-dog-poop-cleanup",
  path: SPRING_PATH,
  title: "Spring Dog Poop Cleanup",
  h1: "Spring Dog Poop Cleanup in Macomb County, MI",
  eyebrow: "After-Winter Yard Cleanup",
  shortDescription:
    "Months of accumulated dog waste can make spring yard cleanup overwhelming. Paws & Pickup helps homeowners in Clinton Township and surrounding communities get their outdoor spaces ready for the season.",
  metaTitle: "Spring Dog Poop Cleanup in Macomb County, MI | Paws & Pickup",
  metaDescription:
    "Spring dog poop cleanup in Macomb County, MI. Free estimates, no contracts, and 50% off one month of weekly pickup for new customers.",
  ctaLabel: "Request My Free Spring Cleanup Estimate",
  primaryCta: "quote",
  explanation: {
    title: "Why Spring Dog Waste Cleanup Matters",
    body: "Michigan winters are long, and snow has a way of covering up what the dog leaves behind. When it melts, the yard can be full of months of accumulated waste, right when you want to open the back door, let the kids out and enjoy warmer weather.\n\nCleaning that up yourself is rarely anyone's idea of a good weekend. A spring cleanup gets the yard usable again, and moving to recurring service afterward keeps the waste from building up all over again.",
  },
  highlights: [
    "Accumulated winter waste",
    "Backyards, front yards and side yards",
    "Single-dog and multi-dog households",
    "Free estimates, no contracts",
    "Optional off-site waste removal (additional fee)",
  ],
  detail: {
    eyebrow: "What's Included",
    title: "What Our Spring Cleanup Covers",
    intro:
      "Spring cleanups are for residential yards. Here's what we take care of, and you can tell us what matters most in your estimate request.",
    items: [
      {
        title: "Backyards",
        body: "The main space for most dogs, and usually where the most waste has collected over the winter.",
      },
      {
        title: "Front Yards",
        body: "The lawn and landscaped areas that face the street.",
      },
      {
        title: "Side Yards",
        body: "The narrow strips beside the house that are easy to forget until the snow is gone.",
      },
      {
        title: "Other Applicable Outdoor Areas",
        body: "Other outdoor areas of your residential property. Tell us what you have in mind.",
      },
      {
        title: "Single-Dog and Multi-Dog Households",
        body: "The cleanup is planned around your yard and how many dogs live there. Tell us about your household in your estimate request.",
      },
      {
        title: "Accumulated Pet Waste",
        body: "Waste that built up over winter is collected and normally placed in your trash bin. Off-site removal is available for an additional fee.",
      },
    ],
  },
  alsoSee: [
    { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
    { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
    { label: "service areas", href: "/service-areas" },
  ],
  // The spring page has its own pricing / offer / reservation sections, so the
  // generic benefits block is skipped.
  benefits: [],
  process: [
    {
      number: "01",
      title: "Request Your Free Estimate",
      description:
        "Tell us where you live, how many dogs you have and how long it's been since the yard was cleaned.",
    },
    {
      number: "02",
      title: "We Assess Your Yard",
      description:
        "We determine whether an initial spring cleanup is needed and explain the pricing before you get started.",
    },
    {
      number: "03",
      title: "Enjoy Your Yard Again",
      description:
        "Receive arrival and completion text notifications when your scheduled cleanup takes place.",
    },
  ],
  gallery: [
    { src: IMAGES.neighborhood, alt: IMAGE_ALTS.neighborhood, label: "Spring Yards" },
    { src: IMAGES.puppy, alt: IMAGE_ALTS.puppy, label: "Backyard Play" },
  ],
  faqs: [
    {
      q: "When does spring cleanup service begin?",
      a: SEASON.offseason
        ? `Paws & Pickup is closed for winter and resumes regular service in ${SEASON.reopeningMonth}. We haven't announced a specific start date, so request a free estimate and we'll be in touch about timing.`
        : "Request a free estimate and we'll be in touch to talk through timing.",
    },
    {
      q: "Can I book a spring cleanup in advance?",
      a: SEASON.advanceBooking
        ? `Yes. Advance booking inquiries are welcome throughout the winter. Choose "${SPRING_OPTION}" in the estimate form and we'll be in touch to discuss your free estimate and spring service. Submitting the form is an inquiry, not a confirmed appointment.`
        : "Request a free estimate and we'll be in touch to discuss your cleanup.",
    },
    {
      q: "How is spring cleanup pricing determined?",
      a: `We assess your yard during the free estimate. When an initial spring cleanup is needed, the charge is double the applicable regular price. For example, a one-dog household on weekly service at ${money(PRICING.weeklyOneDogMonthly)} per month would pay ${money(SPRING_EXAMPLE_PRICE)} for the initial cleanup. Your estimate confirms the price before you commit.`,
    },
    {
      q: "Does every customer need a spring cleanup?",
      a: "No. If your yard has been kept up, you may not need an initial spring cleanup at all. We determine that when we assess your yard during the free estimate.",
    },
    {
      q: "Does the initial spring cleanup get the 50% discount?",
      a: "No. The new-customer discount is 50% off one month of weekly dog poop pickup. If no initial spring cleanup is needed, the discount applies to your first month. If a spring cleanup is required, it applies to your second month.",
    },
    {
      q: "Can I switch to weekly service after a spring cleanup?",
      a: `Yes, and it's the easiest way to keep waste from building up again. Weekly service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, with each additional dog adding ${money(PRICING.weeklyAdditionalDogMonthly)} per month, and there are no contracts. Biweekly service starts at ${money(PRICING.biweeklyPerVisit)} per visit and monthly service at ${money(PRICING.monthlyPerVisit)} per visit.`,
    },
    {
      q: "Do I need to be home for my estimate?",
      a: "No. Customers do not need to be home for a yard estimate. Contact Paws & Pickup to coordinate access.",
    },
  ],
  related: ["recurring", "oneTime", "fullProperty"],
  heroImage: IMAGES.neighborhood,
  heroAlt: IMAGE_ALTS.neighborhood,
  formOption: SPRING_OPTION,
};

/** Shown in the "Reserve Your Spring Cleanup" section. */
export const SPRING_RESERVE_TEXT = reserveWhen;
