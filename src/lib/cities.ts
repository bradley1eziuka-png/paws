// ───────────────────────────────────────────────────────────────────────────
// City landing pages (Warren, Roseville, Fraser, Eastpointe, Harper Woods).
//
// The owner confirmed he currently has customers in each of these cities (no
// counts, streets, neighborhoods or testimonials are published). Deliberately
// NO dog-park, licensing, ordinance or border/adjacency claims: they were
// removed because they were weakly sourced and did not help a visitor decide
// to book. Add real local detail only when the owner can confirm it.
//
// Pricing, estimate, promotion and spring-cleanup content is shared and comes
// from the same components as the rest of the site. What differs per city is
// the introduction, the local notes, the FAQs and the page metadata.
// ───────────────────────────────────────────────────────────────────────────
import { ADDITIONAL_DOG_SUMMARY, money, PRICING, RECURRING_PRICE_SUMMARY } from "./pricing";
import { SEASON } from "./season";
import { IMAGES } from "./site-images";
import { IMAGE_ALTS } from "./services-data";

export interface CityPageData {
  slug: string;
  path: string;
  /** "Warren" */
  name: string;
  county: "Macomb County" | "Wayne County";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  intro: string[];
  faqs: { q: string; a: string }[];
}

const weekly = `${money(PRICING.weeklyOneDogMonthly)} per month for one dog`;
const priceLine = `Weekly pickup starts at ${weekly}, with each additional dog adding ${money(PRICING.weeklyAdditionalDogMonthly)} per month. Biweekly cleanup starts at ${money(PRICING.biweeklyPerVisit)} per visit and monthly cleanup at ${money(PRICING.monthlyPerVisit)} per visit, with each additional dog adding ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit. Other services are quoted through a free estimate.`;

const springWhen = SEASON.offseason
  ? `Paws & Pickup is closed for winter and resumes regular service in ${SEASON.reopeningMonth}. Advance booking inquiries are welcome, so you can request a free estimate now and discuss spring service.`
  : "Request a free estimate and we'll be in touch to talk through timing.";

const desc = (city: string) =>
  `Dog poop removal in ${city}, MI: weekly pickup from ${money(PRICING.weeklyOneDogMonthly)}/month, biweekly from ${money(PRICING.biweeklyPerVisit)}/visit, monthly from ${money(PRICING.monthlyPerVisit)}/visit, plus one-time and spring cleanups. Free estimates, no contracts.`;

export const CITY_PAGES: CityPageData[] = [
  {
    slug: "warren",
    path: "/service-areas/warren",
    name: "Warren",
    county: "Macomb County",
    metaTitle: "Dog Poop Removal in Warren, MI | Paws & Pickup",
    metaDescription: desc("Warren"),
    h1: "Professional Dog Poop Removal in Warren, MI",
    eyebrow: "Warren · Macomb County",
    heroDescription:
      "Warren homeowners can hand the yard cleanup to a local pooper scooper service. Paws & Pickup offers weekly, biweekly and monthly dog poop pickup, one-time cleanups and spring cleanups after winter, with free estimates and no contracts.",
    image: IMAGES.brickHome,
    imageAlt: IMAGE_ALTS.brickHome,
    intro: [
      "Warren is one of the Macomb County communities Paws & Pickup serves from our home base in Clinton Township, and one of the places where we currently have customers. Whether you want weekly pickup so the yard is ready for the kids and the dog, or a single cleanup to catch up after a Michigan winter, we'll build the plan around your household.",
      "Share your city or ZIP code and how many dogs you have, and we'll confirm your address is in our service area when we follow up on your free estimate.",
    ],
    faqs: [
      {
        q: "Do you provide dog poop removal in Warren, MI?",
        a: "Yes. Warren is one of the Macomb County communities we serve, and we currently have customers there. Include your city or ZIP code when you request a free estimate and we'll confirm your address.",
      },
      {
        q: "How much does weekly dog poop pickup cost for a Warren home?",
        a: priceLine,
      },
      {
        q: "Can I book a spring cleanup for my Warren yard?",
        a: `Yes. ${springWhen} We assess your yard during the free estimate to determine whether an initial spring cleanup is needed.`,
      },
    ],
  },
  {
    slug: "roseville",
    path: "/service-areas/roseville",
    name: "Roseville",
    county: "Macomb County",
    metaTitle: "Dog Poop Removal in Roseville, MI | Paws & Pickup",
    metaDescription: desc("Roseville"),
    h1: "Dog Poop Removal Services in Roseville, MI",
    eyebrow: "Roseville · Macomb County",
    heroDescription:
      "Skip the scooping. Paws & Pickup provides recurring dog poop pickup, one-time yard cleanups and spring cleanups for Roseville homes, with free estimates and no long-term contracts.",
    image: IMAGES.redHome,
    imageAlt: IMAGE_ALTS.redHome,
    intro: [
      "Roseville is one of the Macomb County communities where Paws & Pickup currently has customers. If keeping up with the backyard has become one more weekly chore, recurring pickup means you can stop thinking about it, and a one-time or spring cleanup is there for when waste has already piled up.",
      "Tell us your Roseville address or ZIP code and the number of dogs in your household, and we'll recommend a schedule when we follow up on your free estimate.",
    ],
    faqs: [
      {
        q: "Do you offer dog poop pickup in Roseville, MI?",
        a: "Yes. Roseville is one of the communities we serve, and we currently have customers there. Add your address or ZIP code to your free estimate request so we can confirm coverage.",
      },
      {
        q: "Is Paws & Pickup a local Roseville-area business?",
        a: "We're locally owned and operated and based in Clinton Township, and we serve Roseville. Recurring service is available weekly, biweekly, monthly and twice-weekly.",
      },
      {
        q: "What does one-time or spring cleanup cost in Roseville?",
        a: `One-time cleanups are priced through a personalized free estimate. When an initial spring cleanup is needed for accumulated winter waste, the charge is double the regular price; for a one-dog household on weekly service (${money(PRICING.weeklyOneDogMonthly)}/month) that is ${money(PRICING.weeklyOneDogMonthly * PRICING.springCleanupMultiplier)}. ${springWhen}`,
      },
    ],
  },
  {
    slug: "fraser",
    path: "/service-areas/fraser",
    name: "Fraser",
    county: "Macomb County",
    metaTitle: "Dog Poop Removal in Fraser, MI | Paws & Pickup",
    metaDescription: desc("Fraser"),
    h1: "Local Dog Poop Removal in Fraser, MI",
    eyebrow: "Fraser · Macomb County",
    heroDescription:
      "Paws & Pickup, based in Clinton Township, offers weekly, biweekly and monthly dog poop pickup and one-time and spring cleanups for Fraser homes, with free estimates and no contracts.",
    image: IMAGES.neighborhood,
    imageAlt: IMAGE_ALTS.neighborhood,
    intro: [
      "Fraser is one of the Macomb County communities where Paws & Pickup currently has customers. Recurring service is how most households keep the yard from becoming a weekend project.",
      "If you aren't sure whether you need weekly, biweekly or monthly visits, describe your yard and your dogs in the estimate form and we'll talk it through.",
    ],
    faqs: [
      {
        q: "Do you serve Fraser, MI?",
        a: "Yes. Fraser is one of the communities we serve, and we currently have customers there. Add your address or ZIP code to your free estimate request and we'll confirm.",
      },
      {
        q: "How do I get started with weekly pickup in Fraser?",
        a: `Request a free estimate with your address, number of dogs and the schedule you have in mind. ${priceLine}`,
      },
      {
        q: "Can you clean up my Fraser yard after winter?",
        a: `Yes. We assess your yard during the free estimate to decide whether an initial spring cleanup is needed. ${springWhen}`,
      },
    ],
  },
  {
    slug: "eastpointe",
    path: "/service-areas/eastpointe",
    name: "Eastpointe",
    county: "Macomb County",
    metaTitle: "Dog Poop Removal in Eastpointe, MI | Paws & Pickup",
    metaDescription: desc("Eastpointe"),
    h1: "Residential Dog Poop Removal in Eastpointe, MI",
    eyebrow: "Eastpointe · Macomb County",
    heroDescription:
      "Eastpointe dog owners can leave the yard cleanup to a locally owned business. Paws & Pickup provides recurring pickup, one-time cleanups and spring cleanups for Eastpointe homes, with free estimates and no contracts.",
    image: IMAGES.goldendoodle,
    imageAlt: IMAGE_ALTS.goldendoodle,
    intro: [
      "Eastpointe is one of the Macomb County communities where Paws & Pickup currently has customers. Our service is built for ordinary residential yards: front yards, backyards, side yards and other outdoor areas where dogs spend their time.",
      `If you have more than one dog, pricing is simple. ${RECURRING_PRICE_SUMMARY} ${ADDITIONAL_DOG_SUMMARY}`,
    ],
    faqs: [
      {
        q: "Do you provide dog poop pickup in Eastpointe, MI?",
        a: "Yes. Eastpointe is one of the communities we serve, and we currently have customers there. Include your address or ZIP code in your free estimate request.",
      },
      {
        q: "What does it cost to add a second or third dog in Eastpointe?",
        a: `On weekly service, each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month: ${money(PRICING.weeklyOneDogMonthly)} for one dog, ${money(PRICING.weeklyOneDogMonthly + PRICING.weeklyAdditionalDogMonthly)} for two and ${money(PRICING.weeklyOneDogMonthly + 2 * PRICING.weeklyAdditionalDogMonthly)} for three. On biweekly and monthly service, each additional dog adds ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit.`,
      },
      {
        q: "Can I request spring service for my Eastpointe yard now?",
        a: `${springWhen} Choose "Spring Cleanup / Advance Booking" in the form to let us know you're planning ahead.`,
      },
    ],
  },
  {
    slug: "harper-woods",
    path: "/service-areas/harper-woods",
    name: "Harper Woods",
    county: "Wayne County",
    metaTitle: "Dog Poop Removal in Harper Woods, MI | Paws & Pickup",
    metaDescription: desc("Harper Woods"),
    h1: "Dog Poop Removal & Yard Cleanup in Harper Woods, MI",
    eyebrow: "Harper Woods · Wayne County",
    heroDescription:
      "Paws & Pickup is based in Macomb County and also serves Harper Woods in Wayne County. We offer weekly, biweekly and monthly dog poop pickup, one-time cleanups and spring cleanups, with free estimates and no contracts.",
    image: IMAGES.puppy,
    imageAlt: IMAGE_ALTS.puppy,
    intro: [
      "Harper Woods is in Wayne County, outside Macomb County where most of our service area is, and it's one of the places where Paws & Pickup currently has customers. Our home base is in Clinton Township, and the service is the same wherever we work: recurring pickup or a cleanup, scheduled around your household.",
      "If you live in Harper Woods and aren't sure you're in our service area, send a free estimate request with your address and we'll let you know.",
    ],
    faqs: [
      {
        q: "Do you serve Harper Woods even though it's in Wayne County?",
        a: "Yes. We're based in Clinton Township in Macomb County and also serve Harper Woods and Grosse Pointe in Wayne County. We currently have customers in Harper Woods.",
      },
      {
        q: "What are your dog poop removal prices in Harper Woods?",
        a: priceLine,
      },
      {
        q: "Do I need to be home for the estimate in Harper Woods?",
        a: `No. Customers do not need to be home for a yard estimate. Contact Paws & Pickup to coordinate access. ${springWhen}`,
      },
    ],
  },
];

export const CITY_BY_NAME: Record<string, CityPageData> = Object.fromEntries(
  CITY_PAGES.map((c) => [c.name, c]),
);
