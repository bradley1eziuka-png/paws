// ───────────────────────────────────────────────────────────────────────────
// Service content for Paws & Pickup.
//
// The twelve individual offerings (weekly / twice-weekly / biweekly / monthly
// pickup, one-time, same-day, emergency, front / back / side yard, entire
// property, multi-dog) are grouped into five service categories. Every service
// page is generated from this single source of truth.
//
// Rules for copy in this file: no pricing, no guarantees, no guaranteed
// same-day availability, no licensing / insurance / sanitation / health claims,
// no customer or cleanup counts, no reviews.
//
// To hide a service, remove its key from site.config.json → services.enabled.
// Its page then returns 404 and it disappears from the nav, footer, homepage
// and quote form.
// ───────────────────────────────────────────────────────────────────────────

import { siteConfig, type ServiceKey } from "@/config";
import { IMAGES } from "./site-images";

export type ServiceStep = { number: string; title: string; description: string };
export type ServiceBenefit = { title: string; description: string };
export type ServiceFaq = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; label: string };

export interface ServiceConfig {
  key: ServiceKey;
  slug: string;
  path: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  explanation: { title: string; body: string };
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
    eyebrow: "Weekly · Twice-Weekly · Biweekly · Monthly",
    shortDescription:
      "Flexible weekly, twice-weekly, biweekly and monthly pet waste removal designed to keep residential yards consistently clean.",
    metaTitle: "Weekly Dog Poop Pickup in Clinton Township, MI | Paws & Pickup",
    metaDescription:
      "Recurring pet waste removal in Clinton Township and Macomb County. Choose weekly, twice-weekly, biweekly or monthly dog poop pickup. Request a quote from Paws & Pickup.",
    explanation: {
      title: "A Cleaner Yard on a Schedule That Fits",
      body: "Dog waste adds up quickly, and cleaning it up is rarely anyone's favorite weekend chore. With recurring service, Paws & Pickup visits on the schedule you choose so your yard stays ready for kids, pets and backyard plans, without you having to think about it.\n\nPick the frequency that matches your household: weekly suits many households, twice-weekly can help with busier yards, and biweekly or monthly visits may work for lighter needs. If your needs change, just let us know.",
    },
    highlights: [
      "Weekly pickup",
      "Twice-weekly pickup",
      "Biweekly pickup",
      "Monthly pickup",
      "Single-dog and multi-dog households",
    ],
    benefits: [
      {
        title: "Choose Your Frequency",
        description:
          "Four recurring schedules, from twice a week to once a month, so the service matches how your yard is actually used.",
      },
      {
        title: "Set It and Forget It",
        description:
          "Once you're on the schedule, there's no need to remember another chore or plan around it.",
      },
      {
        title: "Local and Responsive",
        description:
          "We're based right here in Clinton Township and open seven days a week, 8 AM to 4 PM.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us About Your Yard",
        description:
          "Share your city or ZIP code, how many dogs you have and any details we should know.",
      },
      {
        number: "02",
        title: "Pick a Frequency",
        description:
          "Choose weekly, twice-weekly, biweekly or monthly pickup, or ask us what we'd suggest.",
      },
      {
        number: "03",
        title: "Come Home to a Cleaner Yard",
        description:
          "We visit on your schedule so your outdoor space stays consistently ready to use.",
      },
    ],
    gallery: [img("happyDog", "Happy Dogs"), img("neighborhood", "Macomb County Neighborhoods")],
    faqs: [
      {
        q: "Which recurring schedules are available?",
        a: "We offer weekly, twice-weekly, biweekly and monthly pet waste removal. Tell us about your yard and dogs in the quote form and we'll help you choose.",
      },
      {
        q: "Can I change my schedule later?",
        a: "If your household's needs change, get in touch and we'll talk through your options. Call (313) 300-0810 or email paws2pickup@gmail.com.",
      },
      {
        q: "Do you offer recurring service outside Clinton Township?",
        a: "Yes. We serve Macomb County and surrounding communities, including Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica.",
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
    eyebrow: "Seasonal & Catch-Up Cleanups",
    shortDescription:
      "A thorough pet waste cleanup for homeowners who need occasional service, seasonal cleanup or help catching up on accumulated dog waste.",
    metaTitle: "One-Time Dog Poop Cleanup in Macomb County, MI | Paws & Pickup",
    metaDescription:
      "Need a one-time dog poop cleanup? Paws & Pickup handles seasonal and catch-up yard cleanups in Clinton Township and Macomb County. Request a quote today.",
    explanation: {
      title: "A Fresh Start for Your Yard",
      body: "Sometimes you don't need ongoing service, you just need the yard dealt with. A one-time cleanup is a good fit after a long winter, before a family gathering, when you're getting a home ready to sell or rent, or any time waste has built up faster than you can keep up with.\n\nTell us roughly how long it's been and how large the yard is, and we'll schedule a visit that gets your outdoor space back to being usable.",
    },
    highlights: [
      "Seasonal and spring cleanups",
      "Catch-up cleanups for built-up waste",
      "Prep before gatherings or moving",
      "No ongoing commitment needed",
    ],
    benefits: [
      {
        title: "No Long-Term Commitment",
        description:
          "Book a single visit when you need it. If you later want regular visits, we can switch you to a recurring schedule.",
      },
      {
        title: "Ready for the Season",
        description:
          "Michigan winters can leave a lot to deal with once the snow melts. A one-time cleanup gets the yard ready for spring.",
      },
      {
        title: "Help Catching Up",
        description: "If waste has accumulated, we'll take care of it so you don't have to.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Describe the Cleanup",
        description:
          "Let us know the size of the yard, how many dogs you have and roughly how long it's been.",
      },
      {
        number: "02",
        title: "Schedule Your Visit",
        description:
          "We'll find a day that works for your one-time cleanup within our 8 AM to 4 PM hours.",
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
        q: "Can I turn a one-time cleanup into regular service?",
        a: "Yes. If you'd like to keep the yard clean going forward, ask about weekly, twice-weekly, biweekly or monthly pickup.",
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
    eyebrow: "When You Need It Fast",
    shortDescription:
      "Pet waste removal for customers who need their yards cleaned quickly, subject to scheduling availability.",
    metaTitle: "Same-Day Dog Poop Removal in Clinton Township, MI | Paws & Pickup",
    metaDescription:
      "Need your yard cleaned quickly? Paws & Pickup offers same-day and emergency pet waste cleanup in Clinton Township and Macomb County, subject to availability.",
    explanation: {
      title: "A Quick Turnaround When Plans Change",
      body: "Company is coming over, a showing is on the calendar, or the yard simply got away from you. When you need pet waste removed quickly, we'll do our best to fit you in.\n\nSame-day and emergency cleanups depend on our schedule for the day, so availability isn't guaranteed. The fastest way to find out is to call us during business hours: we're open Monday through Sunday, 8 AM to 4 PM.",
    },
    highlights: [
      "Same-day requests when schedule allows",
      "Emergency cleanups for last-minute plans",
      "Open seven days a week, 8 AM to 4 PM",
      "Call for the fastest answer",
    ],
    benefits: [
      {
        title: "Fast Help When You Need It",
        description:
          "Last-minute event, house showing or unexpected guests? Reach out and we'll see what's possible.",
      },
      {
        title: "Open Seven Days a Week",
        description: "We're available Monday through Sunday from 8 AM to 4 PM, including weekends.",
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
        title: "Call or Request a Quote",
        description:
          "Calling (313) 300-0810 is the quickest way to ask about same-day availability.",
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
        a: "No. Same-day and emergency cleanups depend on our schedule that day. Call us as early as you can and we'll tell you what's available.",
      },
      {
        q: "What's the fastest way to request an urgent cleanup?",
        a: 'Call (313) 300-0810 during business hours (Monday through Sunday, 8 AM to 4 PM). You can also submit the quote form and choose "Same-day or emergency cleanup."',
      },
      {
        q: "What if you can't fit me in today?",
        a: "We'll let you know the next available option, or you can ask about scheduling a one-time cleanup.",
      },
    ],
    related: ["oneTime", "fullProperty", "recurring"],
    heroImage: IMAGES.sameDay,
    heroAlt: IMAGE_ALTS.sameDay,
    formOption: "Same-day or emergency cleanup",
  },

  fullProperty: {
    slug: "full-property-cleanup",
    path: "/services/full-property-cleanup",
    title: "Full Property Cleanup",
    eyebrow: "Front, Back & Side Yards",
    shortDescription:
      "Pet waste removal throughout front yards, backyards, side yards and other applicable areas of residential properties.",
    metaTitle: "Full Yard Pet Waste Cleanup in Macomb County, MI | Paws & Pickup",
    metaDescription:
      "Pet waste removal for front yards, backyards, side yards and more. Paws & Pickup cleans the whole residential property in Clinton Township and Macomb County.",
    explanation: {
      title: "The Whole Property, Not Just the Backyard",
      body: "Dogs don't confine themselves to one corner of the yard. Waste ends up along fence lines, beside the house, near the driveway and out front where the neighbors walk by.\n\nFull property cleanup covers the applicable outdoor areas of your residential property: the front yard, backyard, side yards and other spaces you tell us about. Let us know which areas matter most when you request a quote.",
    },
    highlights: [
      "Front-yard cleanup",
      "Backyard cleanup",
      "Side-yard cleanup",
      "Entire residential property",
    ],
    benefits: [
      {
        title: "Every Area Covered",
        description:
          "Front, back and side yards, plus other applicable areas of your property, in one visit.",
      },
      {
        title: "Great for Larger Lots",
        description:
          "More ground to cover means more to keep up with. We take that off your plate.",
      },
      {
        title: "Pairs With Recurring Service",
        description:
          "Start with a full cleanup, then keep it that way with weekly, twice-weekly, biweekly or monthly pickup.",
      },
    ],
    process: [
      {
        number: "01",
        title: "Tell Us Which Areas",
        description:
          "Let us know about your front, back and side yards and any areas that need extra attention.",
      },
      {
        number: "02",
        title: "Confirm the Plan",
        description: "We'll talk through access, gates and scheduling so the visit goes smoothly.",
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
        a: "Front yards, backyards, side yards and other applicable areas of residential properties. Tell us about your property when you request a quote.",
      },
      {
        q: "Do I need to be home?",
        a: "Let us know about gate access and any special instructions when you request service, and we'll work out the details with you.",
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
    eyebrow: "Two, Three or More Dogs",
    shortDescription:
      "Pet waste removal tailored to households with multiple dogs and more frequent cleanup needs.",
    metaTitle: "Multi-Dog Poop Pickup in Clinton Township, MI | Paws & Pickup",
    metaDescription:
      "Pet waste removal for households with two, three or more dogs. Paws & Pickup serves Clinton Township and Macomb County with flexible recurring schedules.",
    explanation: {
      title: "More Dogs, More to Keep Up With",
      body: "More dogs means more waste, and a yard can get away from you fast. Multi-dog households often benefit from more frequent visits, such as weekly or twice-weekly pickup, so the yard stays comfortable to use.\n\nTell us how many dogs you have (one, two, three or four or more) and we'll help you find a schedule that makes sense for your home.",
    },
    highlights: [
      "Households with 2, 3 or 4+ dogs",
      "Twice-weekly and weekly schedules available",
      "One-time catch-up cleanups",
      "Schedules built around your household",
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
          "Choose twice-weekly, weekly, biweekly or monthly pickup, or ask us what we'd suggest for your setup.",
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
          "Choose 1, 2, 3 or 4 or more dogs in the quote form and share anything we should know.",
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
        q: "Is there a limit on the number of dogs?",
        a: "The quote form lets you select 1 dog, 2 dogs, 3 dogs or 4 or more dogs. Tell us about your household and we'll go from there.",
      },
      {
        q: "How often should I schedule pickup with several dogs?",
        a: "More dogs often means more frequent visits are helpful. Weekly or twice-weekly schedules are worth considering, and we're happy to talk through what fits your yard.",
      },
      {
        q: "Can you help if the yard is already backed up?",
        a: "Yes. We can start with a one-time cleanup and then set up recurring service.",
      },
    ],
    related: ["recurring", "oneTime", "fullProperty"],
    heroImage: IMAGES.multiDog,
    heroAlt: IMAGE_ALTS.multiDog,
    formOption: "Weekly pickup",
  },
};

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

/** Options for the quote form's "Desired service" menu (order matters). */
export const SERVICE_FORM_OPTIONS = [
  "Weekly pickup",
  "Twice-weekly pickup",
  "Biweekly pickup",
  "Monthly pickup",
  "One-time cleanup",
  "Same-day or emergency cleanup",
  "Other / Not sure",
] as const;

export const DOG_COUNT_OPTIONS = ["1 dog", "2 dogs", "3 dogs", "4 or more dogs"] as const;
