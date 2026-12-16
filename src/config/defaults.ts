// ───────────────────────────────────────────────────────────────────────────
// Default copy for the Paws & Pickup site. Any field can be overridden in
// site.config.json → content. Only facts supplied by the business belong here:
// no reviews, ratings, pricing, guarantees, licensing/insurance claims, or
// customer/cleanup counts.
// ───────────────────────────────────────────────────────────────────────────

import {
  BIWEEKLY_PHRASE,
  money,
  PRICING,
  SPRING_EXAMPLE_PRICE,
  WEEKLY_PHRASE,
} from "@/lib/pricing";
import { SEASON } from "@/lib/season";

// Facts confirmed by the owner are used here; anything not confirmed (prices
// for other services, insurance, sanitation methods, reviews, counts) is not.
const WINTER_FAQ = SEASON.offseason
  ? `Paws & Pickup closes during winter and resumes regular service in ${SEASON.reopeningMonth}. ${
      SEASON.advanceBooking
        ? "Advance bookings are accepted during the offseason, so you can request a free estimate now."
        : "Contact us to ask about the schedule."
    }`
  : "Paws & Pickup closes during the winter months. Contact us to ask about current availability.";

const SAME_DAY_FAQ = SEASON.offseason
  ? `Same-day and emergency cleanups are unavailable during our winter closure. After regular service resumes in ${SEASON.reopeningMonth}, same-day service is available when our schedule allows, so it isn't guaranteed. It is not a 24-hour service.`
  : "Same-day service is available when our schedule allows, so it isn't guaranteed. Call (313) 300-0810 during business hours to check availability for the day. It is not a 24-hour service.";

const HOURS_FAQ = SEASON.offseason
  ? "During our service season we're open Monday through Sunday, 8 AM to 4 PM. We're closed for winter right now, but you can still request a free estimate and we'll be in touch to talk about spring service."
  : "We're open Monday through Sunday, 8 AM to 4 PM.";

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Your Local Macomb County Pooper Scooper Service",
    headline: "Dog Poop Removal in Clinton Township & Macomb County, MI",
    // The seasonal sentence ("Now accepting advance booking requests for March
    // 2027.") is SEASON.heroNote, rendered by the hero as its own line.
    subheadline: `Enjoy a cleaner yard without the dirty work. Professional dog poop scooping starting at ${money(PRICING.weeklyOneDogMonthly)}/month, with no contracts and the flexibility to cancel anytime.`,
  },
  about: {
    eyebrow: "About Paws & Pickup",
    title: "Meet Your Local Clinton Township Pooper Scooper",
    body: "Paws & Pickup is a locally owned and operated pet waste removal business founded by Denzel Banks in Clinton Township, Michigan. We help local dog owners enjoy their yards without having to keep up with one of the least pleasant chores of owning a dog.\n\nWhether you have one dog or several, need help catching up after a Michigan winter or want regular visits throughout the month, we'll help you find a service schedule that makes sense for your home.\n\nWe're based right here in Clinton Township and serve homeowners throughout Macomb County and surrounding communities.",
    badgeTitle: "Locally Owned",
    badgeText: "Founded by Denzel Banks",
  },
  faqs: [
    {
      q: "How much does weekly dog poop removal cost?",
      a: `Weekly recurring service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog. Each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month, and weekly service is billed monthly.`,
    },
    {
      q: "How much does biweekly cleanup cost?",
      a: `Biweekly cleanup starts at ${money(PRICING.biweeklyPerVisit)} per visit for one dog, and each additional dog adds ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit.`,
    },
    {
      q: "How much does monthly dog poop removal cost?",
      a: `Monthly dog poop removal starts at ${money(PRICING.monthlyPerVisit)} per visit for one dog, and each additional dog adds ${money(PRICING.monthlyAdditionalDogPerVisit)} per visit. It's a flexible option for owners who need occasional help without committing to more frequent visits.`,
    },
    {
      q: "Do you offer free estimates?",
      a: "Yes. Paws & Pickup provides free estimates to assess your yard and cleanup needs. Use the form on this page, call (313) 300-0810 or email paws2pickup@gmail.com.",
    },
    {
      q: "Do I have to sign a contract?",
      a: "No. Recurring customers can cancel anytime without a long-term contract.",
    },
    {
      q: "Do I need to be home for my estimate?",
      a: "No. Customers do not need to be home for a yard estimate. Contact Paws & Pickup to coordinate access.",
    },
    {
      q: "How does the 50% discount work?",
      a: "New customers on weekly service receive 50% off their first month if no initial spring cleanup is needed. If an initial spring cleanup is required, the discount applies to the second month.",
    },
    {
      q: "How much does an initial spring cleanup cost?",
      a: `When an initial spring cleanup is necessary, the charge is double the applicable regular price. For example, a one-dog household on weekly service at ${money(PRICING.weeklyOneDogMonthly)} per month would pay ${money(SPRING_EXAMPLE_PRICE)} for the initial cleanup. A free estimate determines whether this cleanup is required.`,
    },
    {
      q: "Do you provide dog poop removal during winter?",
      a: WINTER_FAQ,
    },
    {
      q: "What happens to the collected dog waste?",
      a: "Collected waste is normally placed in the customer's trash bin. Off-site removal is available for an additional fee.",
    },
    {
      q: "Do you clean your equipment between yards?",
      a: "Yes. Equipment is cleaned between uses.",
    },
    {
      q: "Will I know when my yard has been cleaned?",
      a: "Yes. Customers receive a text notification when Paws & Pickup arrives and when the cleanup is complete.",
    },
    {
      q: "Do you serve my city?",
      a: "We're based in Clinton Township and serve Clinton Township, Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica. If you're nearby and don't see your city, call or send a request and we'll let you know.",
    },
    {
      q: "Is same-day dog poop removal available?",
      a: SAME_DAY_FAQ,
    },
    {
      q: "What are your business hours?",
      a: HOURS_FAQ,
    },
  ],
  footerBlurb:
    "Locally owned pet waste removal serving Clinton Township, Macomb County and surrounding communities. Recurring pickup and one-time yard cleanups, with free estimates and no contracts.",
  finalCta: {
    title: "Your Dog Does the Business. We'll Handle the Rest.",
    body: "Ready to spend less time picking up after your dog? Request a free estimate from your local Clinton Township pooper scooper service today.",
  },
  seo: {
    title: "Dog Poop Removal in Clinton Township, MI | Paws & Pickup",
    description: `Weekly dog poop pickup from ${money(PRICING.weeklyOneDogMonthly)}/month in Clinton Township & Macomb County, MI. Free estimates, no contracts, cancel anytime.${SEASON.advanceBooking ? ` Advance booking requests open for ${SEASON.reopening}.` : ""}`,
  },
} as const;

// Re-exported so copy files can reference the confirmed phrases directly.
export { BIWEEKLY_PHRASE, WEEKLY_PHRASE };

// Photography: licensed stock images (Unsplash License) used as illustrative
// placeholders — see docs/IMAGE-CREDITS.md. They are NOT photos of completed
// Paws & Pickup jobs.
export const DEFAULT_IMAGES = {
  hero: "/images/hero-golden-retriever-lawn.webp",
  recurring: "/images/recurring-dog-on-clean-lawn.webp",
  oneTime: "/images/one-time-dog-fall-yard.webp",
  sameDay: "/images/same-day-corgi-on-lawn.webp",
  fullProperty: "/images/full-property-home-lawn.webp",
  multiDog: "/images/multi-dog-golden-retrievers.webp",
  about: "/images/fenced-yard-german-shepherd.webp",
  twoDogs: "/images/two-dogs-backyard-garden.webp",
  playingDogs: "/images/two-golden-retrievers-playing.webp",
  puppy: "/images/puppy-sitting-on-lawn.webp",
  brickHome: "/images/brick-home-front-lawn.webp",
  goldendoodle: "/images/goldendoodle-by-fence.webp",
  happyDog: "/images/happy-golden-retriever-portrait.webp",
  redHome: "/images/red-home-front-yard.webp",
  neighborhood: "/images/neighborhood-green-space.webp",
} as const;
