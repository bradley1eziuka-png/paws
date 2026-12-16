// ───────────────────────────────────────────────────────────────────────────
// Service content for Paws & Pickup.
//
// The twelve individual offerings (weekly / twice-weekly / biweekly / monthly
// pickup, one-time, same-day, emergency, front / back / side yard, entire
// property, multi-dog) are grouped into five service categories. Every service
// page is generated from this single source of truth.
//
// Rules for copy in this file: prices only from src/lib/pricing.ts (confirmed
// by the owner), no guarantees, no guaranteed same-day availability, no
// licensing / insurance / sanitation / health claims, no customer or cleanup
// counts, no reviews. Seasonal wording comes from src/lib/season.ts.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// Its page then returns 404 and it disappears from the nav, footer, homepage
// and quote form.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { IMAGES } from "./site-images";
import {
  ADDITIONAL_DOG_SUMMARY,
  money,
  PRICING,
  RECURRING_PRICE_SUMMARY,
  SPRING_EXAMPLE_PRICE,
} from "./pricing";
import { SEASON } from "./season";

export const SPRING_PATH = "/services/spring-dog-poop-cleanup";
export const SPRING_OPTION = "Spring Cleanup / Advance Booking";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; label: string };

export interface ServiceConfig {
  /** "spring" is the seasonal landing page; it is not part of services.enabled. */
  key: ServiceKey | "spring";
  slug: string;
  path: string;
  /** Short label used in navigation, cards and links. */
  title: string;
  /** Page H1 (keyword-focused). */
  h1: string;
  eyebrow: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  /** Label for the primary hero / final CTA. */
  ctaLabel: string;
  /** "call" makes the phone number the primary CTA (same-day service). */
  primaryCta: "quote" | "call";
  explanation: { title: string; body: string };
  /** Service-specific information block shown after the explanation. */
  detail: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; body: string }[];
  };
  /** Inline cross-links to related service pages. */
  alsoSee: { label: string; href: string }[];
  highlights: string[];
  benefits: ServiceBenefit[];
  process: ServiceStep[];
  gallery: GalleryItem[];
  faqs: ServiceFaq[];
  related: ServiceKey[];
  heroImage: string;
  heroAlt: string;
  /** Matching value in the quote form's "Desired service" menu. */
  formOption: string;
}

export const IMAGE_ALTS = {
  hero: "Happy golden retriever lying on a green lawn with its tongue out",
  recurring: "Golden retriever resting on a bright green, well-kept lawn",
  oneTime: "Dog running across a lawn covered in fallen autumn leaves beside a fence",
  sameDay: "Smiling corgi lying on a green lawn at sunset",
  fullProperty: "Large home with a freshly mowed green lawn in the front yard",
  multiDog: "Two golden retrievers resting together on the grass",
  about: "German shepherd standing at a chain-link fence in a green backyard",
  twoDogs: "Two small white and tan dogs playing together in a backyard garden",
  playingDogs: "Two golden retrievers playing on a grassy lawn",
  puppy: "White puppy sitting on a green lawn with its tongue out",
  brickHome: "Brick suburban home with a well-kept green front lawn",
  goldendoodle: "Curly golden-brown dog peeking out from behind a wooden fence",
  happyDog: "Close-up of a happy golden retriever smiling on a sunny lawn",
  redHome: "Red house with a covered front porch and a landscaped front yard",
  neighborhood: "Grassy neighborhood walking path beside suburban homes",
} as const;

const img = (key: keyof typeof IMAGE_ALTS, label: string): GalleryItem => ({
  src: IMAGES[key],
  alt: IMAGE_ALTS[key],
  label,
});

const BASE_SERVICES: Record<ServiceKey, Omit<ServiceConfig, "key">> = {
  recurring: {
    slug: "recurring-pet-waste-removal",
    path: "/services/recurring-pet-waste-removal",
    title: "Recurring Dog Poop Pickup",
    h1: "Weekly & Recurring Dog Poop Pickup in Macomb County, MI",
    eyebrow: "Weekly · Twice-Weekly · Biweekly · Monthly",
    shortDescription: `Weekly dog poop pickup from ${money(PRICING.weeklyOneDogMonthly)}/month, biweekly from ${money(PRICING.biweeklyPerVisit)}/visit and monthly from ${money(PRICING.monthlyPerVisit)}/visit for Macomb County homes. Free estimates, no contracts.`,
    metaTitle: "Weekly, Biweekly & Monthly Dog Poop Pickup | Paws & Pickup",
    metaDescription: `Weekly dog poop pickup from ${money(PRICING.weeklyOneDogMonthly)}/month in Macomb County and Clinton Township. Biweekly from ${money(PRICING.biweeklyPerVisit)}/visit, monthly from ${money(PRICING.monthlyPerVisit)}/visit. Free estimates.`,
    ctaLabel: "Get My Free Recurring Estimate",
    primaryCta: "quote",
    explanation: {
      title: "Recurring Pet Waste Removal on a Schedule That Fits",
      body: `Dog waste adds up quickly, and cleaning it up is rarely anyone's favorite weekend chore. With recurring service, Paws & Pickup visits on the schedule you choose, so your yard stays ready for kids, pets and backyard plans without it sitting on your to-do list.\n\nMonthly dog poop removal. Keep your yard cleaner with professional pet waste removal once a month. Our monthly pooper scooper service is a flexible option for dog owners who need occasional help maintaining their outdoor spaces without committing to more frequent visits. Monthly service starts at ${money(PRICING.monthlyPerVisit)} per visit for one dog, with an additional ${money(PRICING.monthlyAdditionalDogPerVisit)} per visit for each additional dog.\n\nThere are no long-term contracts, and recurring customers can cancel anytime. If you're not sure which frequency to pick, you don't have to guess. Tell us about your yard and how many dogs you have, and we'll help you choose a schedule.`,
    },
    highlights: [
      "Weekly, biweekly and monthly pickup",
      "Twice-weekly service by estimate",
      "Free estimates",
      "No contracts, cancel anytime",
      "Single-dog and multi-dog households",
      "Arrival and completion texts",
    ],
    detail: {
      eyebrow: "Choosing a Schedule",
      title: "Which Pickup Frequency Fits Your Household?",
      intro:
        "There's no single right answer. Here's how households commonly think about the options.",
      items: [
        {
          title: "Weekly Pickup",
          body: "A practical starting point for many households, and an easy rhythm to settle into.",
        },
        {
          title: "Twice-Weekly Pickup",
          body: "Suited to busier yards or households with multiple dogs, where waste builds up faster.",
        },
        {
          title: "Biweekly Pickup",
          body: "For households that need less frequent help keeping the yard in check.",
        },
        {
          title: "Monthly Pickup",
          body: `Monthly dog poop removal is a flexible option for owners who need occasional help maintaining their outdoor spaces without committing to more frequent visits. It starts at ${money(PRICING.monthlyPerVisit)} per visit for one dog.`,
        },
        {
          title: "Starting With a Spring Cleanup",
          body: "If waste has built up over winter, an initial spring cleanup may be needed before regular visits begin. We assess your yard during the free estimate.",
        },
        {
          title: "One Dog or Several",
          body: "Tell us how many dogs you have. Households with several dogs often look at more frequent visits.",
        },
      ],
    },
    alsoSee: [
      { label: "multi-dog household cleanup", href: "/services/multi-dog-cleanup" },
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
      { label: "spring dog poop cleanup", href: SPRING_PATH },
    ],
    benefits: [
      {
        title: "No Contracts",
        description:
          "Recurring service without a long-term agreement. Cancel anytime if your needs change.",
      },
      {
        title: "Stay Informed",
        description:
          "You get a text when Paws & Pickup arrives and another when your cleanup is complete.",
      },
      {
        title: "Local and Reachable",
        description:
          "We're a locally owned business based in Clinton Township, so it's easy to get in touch when your needs change.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Request Your Free Estimate",
        description:
          "Share your city or ZIP code, how many dogs you have and the schedule you have in mind.",
      },
      {
        number: "02",
        title: "Find the Right Plan",
        description:
          "We assess your yard and help you pick a frequency. If an initial spring cleanup is needed, we explain the pricing first.",
      },
      {
        number: "03",
        title: "Come Home to a Cleaner Yard",
        description:
          "We visit on your schedule and text you when we arrive and when the cleanup is done.",
      },
    ],
    gallery: [img("happyDog", "Happy Dogs"), img("neighborhood", "Macomb County Neighborhoods")],
    faqs: [
      {
        q: "How much does weekly dog poop pickup cost?",
        a: `Weekly service starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, and each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month. Weekly service is billed monthly.`,
      },
      {
        q: "How much does biweekly pickup cost?",
        a: `Biweekly cleanup starts at ${money(PRICING.biweeklyPerVisit)} per visit for one dog, and each additional dog adds ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit.`,
      },
      {
        q: "How much does monthly dog poop removal cost?",
        a: `Monthly dog poop removal starts at ${money(PRICING.monthlyPerVisit)} per visit for one dog, and each additional dog adds ${money(PRICING.monthlyAdditionalDogPerVisit)} per visit. It's a flexible option if you need occasional help without committing to more frequent visits.`,
      },
      {
        q: "Do I have to sign a contract?",
        a: "No. Recurring customers can cancel anytime without a long-term contract.",
      },
      {
        q: "Which recurring schedules are available?",
        a: `We offer weekly, twice-weekly, biweekly and monthly pet waste removal. ${RECURRING_PRICE_SUMMARY} Twice-weekly service is quoted in a free estimate.`,
      },
      {
        q: "How do I choose between weekly and twice-weekly pickup?",
        a: "Weekly pickup is a practical starting point for many households. Twice-weekly pickup can suit busier yards or homes with multiple dogs. If you're unsure, describe your yard and we'll help you pick.",
      },
      {
        q: "Will I need an initial spring cleanup?",
        a: `Only if accumulated winter waste makes one necessary, which we determine when we assess your yard during the free estimate. When it is required, the charge is double the applicable regular price. For a one-dog household on weekly service, that would be ${money(SPRING_EXAMPLE_PRICE)}.`,
      },
      {
        q: "How does the new-customer discount work?",
        a: "New customers on weekly service receive 50% off their first month if no initial spring cleanup is needed. If an initial spring cleanup is required, the discount applies to the second month. The offer applies to weekly service only, not biweekly or monthly service.",
      },
      {
        q: "Can I change my schedule later?",
        a: "If your household's needs change, get in touch and we'll talk through your options. Call (313) 300-0810 or email paws2pickup@gmail.com. There's no contract, and you can cancel anytime.",
      },
      {
        q: "Do you offer recurring service outside Clinton Township?",
        a: "Yes. We serve Macomb County and surrounding communities, including Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica.",
      },
      {
        q: "How do I get a free recurring pickup estimate?",
        a: "Use the estimate form, call (313) 300-0810 or email paws2pickup@gmail.com with your location, number of dogs and the frequency you have in mind.",
      },
    ],
    related: ["multiDog", "oneTime", "fullProperty"],
    heroImage: IMAGES.recurring,
    heroAlt: IMAGE_ALTS.recurring,
    formOption: "Weekly pickup",
  },

  oneTime: {
    slug: "one-time-yard-cleanup",
    path: "/services/one-time-yard-cleanup",
    title: "One-Time Yard Cleanup",
    h1: "One-Time Dog Poop Cleanup in Macomb County, MI",
    eyebrow: "Seasonal & Catch-Up Cleanups",
    shortDescription:
      "A one-time dog poop cleanup for waste that has built up, spring cleanups after Michigan winters and yard prep before guests arrive. Free estimates.",
    metaTitle: "One-Time Dog Poop Cleanup in Macomb County | Paws & Pickup",
    metaDescription:
      "One-time dog poop cleanup in Macomb County and Clinton Township. Spring and catch-up pet waste removal for your yard. Request a free estimate.",
    ctaLabel: "Request a Free Cleanup Estimate",
    primaryCta: "quote",
    explanation: {
      title: "A Fresh Start for Your Yard",
      body: "Sometimes you don't need ongoing service. You just need the yard dealt with. A one-time cleanup is a practical choice when waste has accumulated faster than you can keep up with, such as after a long Michigan winter.\n\nIt's also useful before a backyard gathering, when you're moving into or out of a property, or when you're simply too busy to get to it. If you like how the yard looks afterward, you can ask about moving to a recurring schedule.\n\nOne-time cleanups are priced through a personalized free estimate, so you'll know the cost before you commit. Collected waste normally goes in your trash bin, and off-site removal is available for an additional fee.",
    },
    highlights: [
      "Free estimates",
      "Spring and seasonal cleanups",
      "Catch-up cleanups for accumulated waste",
      "Optional off-site waste removal (additional fee)",
      "Option to switch to recurring service",
    ],
    detail: {
      eyebrow: "Free Estimates",
      title: "What to Include When You Request an Estimate",
      intro:
        "A few details help us understand the job. Share what you can, and we'll follow up with questions if we need more.",
      items: [
        {
          title: "Your Location",
          body: "Your city or ZIP code, so we can confirm you're in our service area.",
        },
        { title: "Number of Dogs", body: "How many dogs use the yard." },
        {
          title: "Areas to Clean",
          body: "Whether it's the backyard, front yard, side yard or several areas.",
        },
        {
          title: "How Long It's Been",
          body: "A rough idea of how long since the last cleanup, such as since last fall.",
        },
        {
          title: "Yard Size and Layout",
          body: "Roughly how large the yard is and anything notable about its layout.",
        },
        {
          title: "Timing",
          body: "Any date you'd like it done by, such as before a party or a move.",
        },
      ],
    },
    alsoSee: [
      { label: "spring dog poop cleanup", href: SPRING_PATH },
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
      { label: "full yard cleanup", href: "/services/full-property-cleanup" },
    ],
    benefits: [
      {
        title: "Book a Single Visit",
        description:
          "Request one cleanup without setting up a recurring schedule. If you later want regular visits, just ask.",
      },
      {
        title: "Ready for the Season",
        description:
          "Michigan winters can leave a lot to deal with once the snow melts. A one-time cleanup helps get the yard ready for spring.",
      },
      {
        title: "Help Catching Up",
        description: "If waste has accumulated, we'll take care of it so you don't have to.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Request Your Free Estimate",
        description:
          "Let us know the size of the yard, how many dogs you have and roughly how long it's been.",
      },
      {
        number: "02",
        title: "Schedule Your Visit",
        description: SEASON.offseason
          ? `We're closed for winter and resume regular service in ${SEASON.reopeningMonth}. Advance booking inquiries are welcome, and we'll be in touch to discuss timing.`
          : "We'll find a day that works for your one-time cleanup within our 8 AM to 4 PM hours.",
      },
      {
        number: "03",
        title: "Enjoy the Yard Again",
        description: "Step outside to a yard that's ready for pets, kids and relaxing.",
      },
    ],
    gallery: [img("brickHome", "Front Yards"), img("puppy", "Backyard Play")],
    faqs: [
      {
        q: "When is a one-time cleanup a good choice?",
        a: "It works well for seasonal cleanups, catching up on accumulated waste, or getting a yard ready before guests, a move or a special occasion.",
      },
      {
        q: "Can you help if waste has built up over winter?",
        a: "Yes. A one-time catch-up cleanup is a good fit when waste has accumulated, such as after a long Michigan winter. Tell us roughly how long it's been when you request a quote.",
      },
      {
        q: "Can I turn a one-time cleanup into regular service?",
        a: "Yes. If you'd like to keep the yard clean going forward, ask about weekly, twice-weekly, biweekly or monthly pickup.",
      },
      {
        q: "How much does a one-time cleanup cost?",
        a: "One-time cleanups are priced through a personalized free estimate based on your yard and how much waste has accumulated. Contact Paws & Pickup to get started.",
      },
      {
        q: "What happens to the waste you collect?",
        a: "Collected waste is normally placed in your trash bin. Off-site removal is available for an additional fee.",
      },
      {
        q: "Is a one-time cleanup available right now?",
        a: SEASON.offseason
          ? `Paws & Pickup is closed for winter and resumes regular service in ${SEASON.reopeningMonth}. You can request a free estimate now to plan ahead for a spring cleanup.`
          : "Request a free estimate and we'll be in touch to talk through timing.",
      },
      {
        q: "What should I tell you when I request a one-time cleanup?",
        a: "Your city or ZIP code, the number of dogs, which areas of the property need attention and about how long it's been since the last cleanup. Any extra detail helps us plan.",
      },
    ],
    related: ["recurring", "fullProperty", "sameDay"],
    heroImage: IMAGES.oneTime,
    heroAlt: IMAGE_ALTS.oneTime,
    formOption: "One-time cleanup",
  },

  sameDay: {
    slug: "same-day-poop-removal",
    path: "/services/same-day-poop-removal",
    title: "Same-Day & Emergency Cleanup",
    h1: "Same-Day Dog Poop Removal in Clinton Township, MI",
    eyebrow: "Subject to Availability",
    shortDescription:
      "Need your yard cleaned up quickly? Call to check same-day availability. During our service season we're open Monday through Sunday, 8 AM to 4 PM.",
    metaTitle: "Same-Day Dog Poop Removal in Clinton Township | Paws & Pickup",
    metaDescription:
      "Need dog poop removed quickly? Call Paws & Pickup to check same-day pet waste cleanup availability in Clinton Township and Macomb County.",
    ctaLabel: "Call to Check Availability",
    primaryCta: "call",
    explanation: {
      title: "A Quick Turnaround When Plans Change",
      body: "Company is coming over or the yard simply got away from you. When you need pet waste removed quickly, call us and we'll do our best to fit you in.\n\nSame-day cleanups depend on our schedule for the day, so availability isn't guaranteed, and this isn't a 24-hour service. The fastest way to find out is to call during business hours. During our service season we're open Monday through Sunday, 8 AM to 4 PM, including weekends.",
    },
    highlights: [
      "Same-day requests when the schedule allows",
      "Last-minute and urgent cleanups",
      "In season: Monday – Sunday, 8 AM to 4 PM",
      "Call for the fastest answer",
    ],
    detail: {
      eyebrow: "When It Helps",
      title: "Last-Minute Situations We Can Help With",
      intro:
        "If your yard needs attention sooner than a regular schedule allows, call and tell us what's going on.",
      items: [
        {
          title: "Last-Minute Gatherings",
          body: "A cookout or birthday is coming up faster than expected and the yard isn't ready.",
        },
        {
          title: "Unexpected Visitors",
          body: "Family or friends are stopping by and you'd like the yard to be presentable.",
        },
        {
          title: "Urgent Yard Cleanup",
          body: "Waste has built up and you'd rather not wait for the next available regular visit.",
        },
        {
          title: "Weekend Requests",
          body: "In season we're open Saturday and Sunday during business hours, so weekends are worth a call.",
        },
        {
          title: "Call to Confirm",
          body: "Availability changes day to day. Calling is the quickest way to find out what's possible.",
        },
        {
          title: "If We Can't Fit You In",
          body: "We'll tell you the next available option, or you can ask about booking a one-time cleanup.",
        },
      ],
    },
    alsoSee: [
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
      { label: "spring dog poop cleanup", href: SPRING_PATH },
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
    ],
    benefits: [
      {
        title: "Quick Help When Plans Change",
        description:
          "Last-minute event or unexpected guests? Reach out and we'll see what's possible.",
      },
      {
        title: "Seven Days a Week in Season",
        description:
          "During our service season we're available Monday through Sunday from 8 AM to 4 PM, including weekends.",
      },
      {
        title: "Honest About Availability",
        description:
          "Same-day service depends on scheduling. We'll tell you straight whether we can make it work.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Call Us",
        description:
          "Calling (313) 300-0810 during business hours is the quickest way to ask about same-day availability.",
      },
      {
        number: "02",
        title: "We Check the Schedule",
        description: "We'll let you know if a same-day or next-available visit is possible.",
      },
      {
        number: "03",
        title: "Yard Cleaned Up",
        description:
          "If we can fit you in, we'll take care of the cleanup so you can get on with your day.",
      },
    ],
    gallery: [img("goldendoodle", "Backyard Companions"), img("redHome", "Front Yards")],
    faqs: [
      {
        q: "Do you guarantee same-day service?",
        a: "No. Same-day cleanups depend on our schedule that day. Call us as early as you can and we'll tell you what's available.",
      },
      {
        q: "Is this a 24-hour emergency service?",
        a: "No. During our service season we're open Monday through Sunday, 8 AM to 4 PM. Same-day requests are handled within those hours when the schedule allows.",
      },
      {
        q: "What's the fastest way to request an urgent cleanup?",
        a: 'Call (313) 300-0810 during business hours. You can also submit the estimate form and choose "Same-day or emergency cleanup," but a call is quicker for same-day requests.',
      },
      {
        q: "What if you can't fit me in today?",
        a: "We'll let you know the next available option, or you can ask about scheduling a one-time cleanup.",
      },
    ],
    related: ["oneTime", "fullProperty", "recurring"],
    heroImage: IMAGES.sameDay,
    heroAlt: IMAGE_ALTS.sameDay,
    formOption: SEASON.offseason ? SPRING_OPTION : "Same-day or emergency cleanup",
  },

  fullProperty: {
    slug: "full-property-cleanup",
    path: "/services/full-property-cleanup",
    title: "Full Property Cleanup",
    h1: "Full Yard Dog Waste Cleanup in Macomb County, MI",
    eyebrow: "Front, Back & Side Yards",
    shortDescription:
      "Dog waste cleanup for the whole residential property: backyards, front lawns, side yards, fence lines and other outdoor areas.",
    metaTitle: "Full Yard Dog Waste Cleanup in Macomb County | Paws & Pickup",
    metaDescription:
      "Full yard dog waste cleanup for front yards, backyards, side yards and fence lines in Macomb County and Clinton Township. Request a free estimate.",
    ctaLabel: "Get My Free Yard Cleanup Estimate",
    primaryCta: "quote",
    explanation: {
      title: "The Whole Property, Not Just One Corner of the Yard",
      body: "Dogs don't confine themselves to one spot. Waste ends up along fence lines, beside the house, near the driveway and out front where the neighbors walk by.\n\nA full yard cleanup covers the applicable outdoor areas of your residential property. It's a good fit when you want the whole property dealt with, including larger lots with more ground to cover. Tell us which areas matter most when you request a free, personalized estimate.\n\nCollected waste normally goes in your trash bin, with optional off-site removal available for an additional fee, and our equipment is cleaned between uses.",
    },
    highlights: [
      "Front-yard cleanup",
      "Backyard cleanup",
      "Side-yard cleanup",
      "Fence lines and other applicable areas",
      "Free personalized estimates",
      "Equipment cleaned between uses",
    ],
    detail: {
      eyebrow: "Areas of Your Property",
      title: "Where We Clean",
      intro:
        "Every property is laid out differently. Here are the areas people most often ask about.",
      items: [
        {
          title: "Front Yards",
          body: "The lawn and landscaped areas that face the street.",
        },
        {
          title: "Backyards",
          body: "The main living space for most dogs, and usually where the most waste collects.",
        },
        {
          title: "Side Yards",
          body: "The narrow strips beside the house that are easy to forget until you need them.",
        },
        {
          title: "Fence Lines",
          body: "Dogs often patrol and mark along fences, so the edges of a yard deserve attention.",
        },
        {
          title: "Other Outdoor Areas",
          body: "Other applicable areas of your residential property. Tell us what you have in mind.",
        },
        {
          title: "Larger Properties",
          body: "More ground to cover means more to keep up with. Describe the size and layout and we'll build your free estimate around it.",
        },
      ],
    },
    alsoSee: [
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
      { label: "spring dog poop cleanup", href: SPRING_PATH },
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
    ],
    benefits: [
      {
        title: "Every Area in One Plan",
        description:
          "Front, back and side yards, plus other applicable areas of your property, handled together.",
      },
      {
        title: "Helpful for Larger Lots",
        description:
          "More ground to cover means more to keep up with. We take that off your plate.",
      },
      {
        title: "Pairs With Recurring Service",
        description:
          "Start with a full cleanup, then keep the property in shape with weekly, twice-weekly, biweekly or monthly pickup.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Request Your Free Estimate",
        description:
          "Tell us about your front, back and side yards and any areas that need extra attention.",
      },
      {
        number: "02",
        title: "Confirm the Plan",
        description: SEASON.offseason
          ? `We'll go over the details with you. Regular service resumes in ${SEASON.reopeningMonth}, and advance booking inquiries are welcome.`
          : "We'll go over the details and scheduling with you before the visit.",
      },
      {
        number: "03",
        title: "A Property You Can Use",
        description: "Enjoy walking through every part of your yard again.",
      },
    ],
    gallery: [img("redHome", "Front Yards"), img("about", "Fenced Backyards")],
    faqs: [
      {
        q: "Which areas of my property can you clean?",
        a: "Front yards, backyards, side yards, fence lines and other applicable outdoor areas of residential properties. Tell us about your property when you request your free estimate.",
      },
      {
        q: "Do you offer free estimates for full property cleanups?",
        a: "Yes. Paws & Pickup provides free, personalized estimates based on your property's size, layout and how much waste has accumulated.",
      },
      {
        q: "What happens to the waste?",
        a: "Collected waste is normally placed in your trash bin. Off-site removal is available for an additional fee.",
      },
      {
        q: "Is a full property cleanup available right now?",
        a: SEASON.offseason
          ? `Paws & Pickup is closed for winter and resumes regular service in ${SEASON.reopeningMonth}. Advance booking inquiries are welcome, so you can request an estimate now.`
          : "Request a free estimate and we'll be in touch to talk through timing.",
      },
      {
        q: "How do I describe my property's layout?",
        a: "In the estimate form's details box, mention which areas need attention (front, back, side), roughly how large the yard is and anything notable about its layout, such as fenced sections.",
      },
      {
        q: "How is this different from a one-time cleanup?",
        a: "A one-time cleanup is about timing: a single visit to deal with accumulated waste. A full yard cleanup is about coverage: making sure every applicable area of the property is addressed. Many requests are both.",
      },
      {
        q: "Can I combine a full cleanup with recurring service?",
        a: "Yes. Many homeowners start with a full cleanup and then choose a recurring schedule to keep things up.",
      },
    ],
    related: ["recurring", "oneTime", "multiDog"],
    heroImage: IMAGES.fullProperty,
    heroAlt: IMAGE_ALTS.fullProperty,
    formOption: "Other / Not sure",
  },

  multiDog: {
    slug: "multi-dog-cleanup",
    path: "/services/multi-dog-cleanup",
    title: "Multi-Dog Household Cleanup",
    h1: "Pet Waste Removal for Multi-Dog Households",
    eyebrow: "Two, Three or More Dogs",
    shortDescription:
      "Pooper scooper service for households with two, three or more dogs, with pickup schedules built around how much your yard has to handle.",
    metaTitle: "Multi-Dog Pooper Scooper Service | Paws & Pickup",
    metaDescription: `Pooper scooper service for multi-dog households in Macomb County. Weekly pickup from ${money(PRICING.weeklyOneDogMonthly)}/month for one dog, ${money(PRICING.weeklyAdditionalDogMonthly)} more per added dog. Free estimates.`,
    ctaLabel: "Get My Multi-Dog Estimate",
    primaryCta: "quote",
    explanation: {
      title: "More Dogs, More to Keep Up With",
      body: `More dogs means more waste, and a yard can get away from you fast. Households with two, three or more dogs often look at more frequent visits so the yard stays comfortable to use.\n\nTell us how many dogs you have (the estimate form offers 1, 2, 3 or 4 or more) and we'll help you find a schedule that makes sense for your home.\n\nFor weekly service, pricing starts at ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, and each additional dog adds ${money(PRICING.weeklyAdditionalDogMonthly)} per month. Biweekly and monthly service add ${money(PRICING.biweeklyAdditionalDogPerVisit)} per visit for each additional dog.`,
    },
    highlights: [
      "Households with 2, 3 or 4+ dogs",
      "Just $10 more per extra dog on weekly, biweekly or monthly service",
      "Twice-weekly and weekly schedules available",
      "Free personalized estimates",
      "No contracts, cancel anytime",
    ],
    detail: {
      eyebrow: "Planning Your Service",
      title: "Pickup Options for Multi-Dog Yards",
      intro: "A few ways households with several dogs commonly approach it.",
      items: [
        {
          title: "Twice-Weekly Pickup",
          body: "Suited to busier yards where several dogs use the same space every day.",
        },
        {
          title: "Weekly Pickup",
          body: "A practical starting point for many households, including some with more than one dog.",
        },
        {
          title: "Biweekly or Monthly",
          body: "Also available if your household needs less frequent help.",
        },
        {
          title: "Catch-Up Cleanup First",
          body: "If the yard is behind, begin with a one-time cleanup and move to recurring service.",
        },
        {
          title: "Recurring Maintenance",
          body: "Keep the yard from backing up again with visits on a schedule you choose.",
        },
        {
          title: "A Free Personalized Estimate",
          body: "Tell us about your dogs and your yard and we'll build the estimate around your household.",
        },
      ],
    },
    alsoSee: [
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
      { label: "spring dog poop cleanup", href: SPRING_PATH },
    ],
    benefits: [
      {
        title: "Built for Busy Yards",
        description:
          "With several dogs using the yard every day, regular visits help keep it from getting out of hand.",
      },
      {
        title: "Flexible Frequency",
        description:
          "Choose twice-weekly, weekly, biweekly or monthly pickup, or ask what we'd suggest for your setup.",
      },
      {
        title: "Start With a Catch-Up",
        description:
          "If the yard is behind, begin with a one-time cleanup and move into recurring service from there.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Pack",
        description:
          "Choose 1, 2, 3 or 4 or more dogs in the estimate form and share anything we should know.",
      },
      {
        number: "02",
        title: "Choose a Schedule",
        description:
          "Pick the pickup frequency that suits your household, or ask for our suggestion.",
      },
      {
        number: "03",
        title: "Let the Dogs Play",
        description:
          "Enjoy a yard that's ready for every member of the family, furry ones included.",
      },
    ],
    gallery: [img("twoDogs", "Backyard Buddies"), img("playingDogs", "Playtime on the Lawn")],
    faqs: [
      {
        q: "Do you service households with more than one dog?",
        a: "Yes. We work with single-dog and multi-dog households. Tell us how many dogs you have when you request your free estimate.",
      },
      {
        q: "How much does weekly service cost for more than one dog?",
        a: `Weekly service is ${money(PRICING.weeklyOneDogMonthly)} per month for one dog, ${money(PRICING.weeklyOneDogMonthly + PRICING.weeklyAdditionalDogMonthly)} for two, ${money(PRICING.weeklyOneDogMonthly + 2 * PRICING.weeklyAdditionalDogMonthly)} for three and ${money(PRICING.weeklyOneDogMonthly + 3 * PRICING.weeklyAdditionalDogMonthly)} for four. ${ADDITIONAL_DOG_SUMMARY} Twice-weekly service is quoted in a free estimate.`,
      },
      {
        q: "How often should I schedule pickup with several dogs?",
        a: "More dogs often means more frequent visits are helpful. Weekly or twice-weekly schedules are worth considering, and we're happy to talk through what fits your yard.",
      },
      {
        q: "Can you help if the yard is already backed up?",
        a: "Yes. We can start with a one-time cleanup and then set up recurring service.",
      },
      {
        q: "How many dogs can I list in the quote form?",
        a: "The form offers 1 dog, 2 dogs, 3 dogs or 4 or more dogs. Whatever your household looks like, tell us in the details box and we'll prepare a personalized estimate.",
      },
    ],
    related: ["recurring", "oneTime", "fullProperty"],
    heroImage: IMAGES.multiDog,
    heroAlt: IMAGE_ALTS.multiDog,
    formOption: "Weekly pickup",
  },
};

// Offseason overrides. While the business is closed for winter, same-day and
// emergency cleanup cannot be requested, so that page keeps its URL, metadata
// and search intent but swaps its call-now CTA for an advance-booking one.
const SEASONAL_OVERRIDES: Partial<Record<ServiceKey, Partial<Omit<ServiceConfig, "key">>>> =
  SEASON.offseason
    ? {
        sameDay: {
          eyebrow: "Unavailable During the Winter Closure",
          shortDescription: `Same-day and emergency cleanups are unavailable while we're closed for winter. Regular service resumes in ${SEASON.reopeningMonth}${SEASON.advanceBooking ? ", and advance booking inquiries are welcome" : ""}. After reopening, same-day service is subject to availability.`,
          ctaLabel: "Request a Free Estimate",
          primaryCta: "quote",
          explanation: {
            title: "A Quick Turnaround, After We Reopen",
            body: `Paws & Pickup is closed for winter, so same-day and emergency cleanups are not available right now. Regular service resumes in ${SEASON.reopeningMonth}${SEASON.advanceBooking ? `, and we're accepting advance booking inquiries in the meantime. You can request a free estimate and discuss spring service` : ""}.\n\nOnce we reopen, same-day cleanups depend on our schedule for the day, so availability isn't guaranteed, and this isn't a 24-hour service. During our service season we're open Monday through Sunday, 8 AM to 4 PM, including weekends.`,
          },
          highlights: [
            "Closed for winter, reopening in " + SEASON.reopeningMonth,
            "Advance booking inquiries welcome",
            "Same-day requests subject to availability after reopening",
            "Not a 24-hour service",
          ],
          process: [
            {
              number: "01",
              title: "Request a Free Estimate",
              description:
                "Tell us about your yard and the cleanup you have in mind. This is the best way to get on the schedule now.",
            },
            {
              number: "02",
              title: "We Plan Your Spring Service",
              description: `We'll be in touch to discuss your needs. Regular service resumes in ${SEASON.reopeningMonth}.`,
            },
            {
              number: "03",
              title: "Same-Day Help Once We're Open",
              description:
                "After reopening, call to ask about same-day availability. It depends on that day's schedule.",
            },
          ],
          faqs: [
            {
              q: "Is same-day or emergency cleanup available right now?",
              a: `No. Same-day and emergency cleanups are unavailable during our winter closure. Regular service resumes in ${SEASON.reopeningMonth}.`,
            },
            {
              q: "Can I still book a cleanup in advance?",
              a: SEASON.advanceBooking
                ? "Yes. Advance booking inquiries are welcome. Request a free estimate and we'll be in touch to discuss your spring service."
                : "Contact us to ask about the schedule.",
            },
            {
              q: "Will you guarantee same-day service once you reopen?",
              a: "No. Same-day cleanups depend on our schedule that day. Call us as early as you can and we'll tell you what's available.",
            },
            {
              q: "Is this a 24-hour emergency service?",
              a: "No. During our service season we're open Monday through Sunday, 8 AM to 4 PM, and same-day requests are handled within those hours when the schedule allows.",
            },
          ],
        },
      }
    : {};

const { enabled, overrides } = siteConfig.services;

export const SERVICES = Object.fromEntries(
  (Object.keys(BASE_SERVICES) as ServiceKey[]).map((key) => {
    const base = BASE_SERVICES[key];
    const o = overrides[key] ?? {};
    return [
      key,
      {
        key,
        ...base,
        ...(SEASONAL_OVERRIDES[key] ?? {}),
        title: o.title || base.title,
        shortDescription: o.shortDescription || base.shortDescription,
      } satisfies ServiceConfig,
    ];
  }),
) as Record<ServiceKey, ServiceConfig>;

export const SERVICE_LIST: ServiceConfig[] = enabled.map((key) => SERVICES[key]);

export function isServiceEnabled(key: ServiceKey) {
  return enabled.includes(key);
}

/** Options for the estimate form's "Desired service" menu (order matters). */
export const SERVICE_FORM_OPTIONS = [
  "Weekly pickup",
  "Twice-weekly pickup",
  "Biweekly pickup",
  "Monthly pickup",
  "One-time cleanup",
  SPRING_OPTION,
  ...(SEASON.offseason ? [] : (["Same-day or emergency cleanup"] as const)),
  "Other / Not sure",
] as const;

/** Short URL values for pre-selecting a service: /?service=weekly#quote */
export const SERVICE_PARAMS: Record<string, string> = {
  weekly: "Weekly pickup",
  biweekly: "Biweekly pickup",
  monthly: "Monthly pickup",
  onetime: "One-time cleanup",
  spring: SPRING_OPTION,
  sameday: "Same-day or emergency cleanup",
  other: "Other / Not sure",
};

export const DOG_COUNT_OPTIONS = ["1 dog", "2 dogs", "3 dogs", "4 or more dogs"] as const;
