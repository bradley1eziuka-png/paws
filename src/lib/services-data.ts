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
    shortDescription:
      "Weekly, twice-weekly, biweekly and monthly dog poop pickup for Macomb County homes, so scooping stops living on your to-do list.",
    metaTitle: "Weekly Dog Poop Pickup in Macomb County | Paws & Pickup",
    metaDescription:
      "Weekly, twice-weekly, biweekly or monthly dog poop pickup in Macomb County and Clinton Township. Flexible recurring pet waste removal. Request a quote.",
    ctaLabel: "Get My Recurring Pickup Quote",
    primaryCta: "quote",
    explanation: {
      title: "Recurring Pet Waste Removal on a Schedule That Fits",
      body: "Dog waste adds up quickly, and cleaning it up is rarely anyone's favorite weekend chore. With recurring service, Paws & Pickup visits on the schedule you choose, so your yard stays ready for kids, pets and backyard plans without it sitting on your to-do list.\n\nIf you're not sure which frequency to pick, you don't have to guess. Tell us about your yard and how many dogs you have, and we'll help you choose a schedule. If your needs change later, let us know and we'll talk through your options.",
    },
    highlights: [
      "Weekly pickup",
      "Twice-weekly pickup",
      "Biweekly pickup",
      "Monthly pickup",
      "Single-dog and multi-dog households",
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
          body: "Occasional help for lighter cleanup needs.",
        },
        {
          title: "Starting With a Cleanup",
          body: "If waste has already built up, begin with a one-time catch-up cleanup and move to recurring service from there.",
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
    ],
    benefits: [
      {
        title: "Choose Your Frequency",
        description:
          "Four recurring schedules, from twice a week to once a month, so the service matches how your yard is actually used.",
      },
      {
        title: "A Chore Off Your List",
        description:
          "Once your schedule is set, there's one less weekly task to remember or plan around.",
      },
      {
        title: "A Local Business You Can Reach",
        description:
          "We're based in Clinton Township and open seven days a week, 8 AM to 4 PM, so it's easy to get in touch when your needs change.",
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
          "Choose weekly, twice-weekly, biweekly or monthly pickup, or ask what we'd suggest.",
      },
      {
        number: "03",
        title: "Come Home to a Cleaner Yard",
        description:
          "We visit on your schedule so your outdoor space is ready when you want to use it.",
      },
    ],
    gallery: [img("happyDog", "Happy Dogs"), img("neighborhood", "Macomb County Neighborhoods")],
    faqs: [
      {
        q: "Which recurring schedules are available?",
        a: "We offer weekly, twice-weekly, biweekly and monthly pet waste removal. Tell us about your yard and dogs in the quote form and we'll help you choose.",
      },
      {
        q: "How do I choose between weekly and twice-weekly pickup?",
        a: "Weekly pickup is a practical starting point for many households. Twice-weekly pickup can suit busier yards or homes with multiple dogs. If you're unsure, describe your yard and we'll help you pick.",
      },
      {
        q: "Can I start with a cleanup before recurring service begins?",
        a: "Yes. If waste has already accumulated, a one-time catch-up cleanup can come first, followed by recurring pickup to keep up with it.",
      },
      {
        q: "Can I change my schedule later?",
        a: "If your household's needs change, get in touch and we'll talk through your options. Call (313) 300-0810 or email paws2pickup@gmail.com.",
      },
      {
        q: "Do you offer recurring service outside Clinton Township?",
        a: "Yes. We serve Macomb County and surrounding communities, including Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica.",
      },
      {
        q: "How do I get a recurring pickup quote?",
        a: "Use the quote form, call (313) 300-0810 or email paws2pickup@gmail.com with your location, number of dogs and the frequency you have in mind.",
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
      "A one-time dog poop cleanup for waste that has built up, spring cleanups after Michigan winters and yard prep before guests arrive.",
    metaTitle: "One-Time Dog Poop Cleanup in Macomb County | Paws & Pickup",
    metaDescription:
      "One-time dog poop cleanup in Macomb County and Clinton Township. Seasonal, spring and catch-up pet waste removal for your yard. Request a quote.",
    ctaLabel: "Request a Yard Cleanup Quote",
    primaryCta: "quote",
    explanation: {
      title: "A Fresh Start for Your Yard",
      body: "Sometimes you don't need ongoing service. You just need the yard dealt with. A one-time cleanup is a practical choice when waste has accumulated faster than you can keep up with, such as after a long Michigan winter.\n\nIt's also useful before a backyard gathering, when you're moving into or out of a property, or when you're simply too busy to get to it. If you like how the yard looks afterward, you can ask about moving to a recurring schedule.",
    },
    highlights: [
      "Spring and seasonal cleanups",
      "Catch-up cleanups for accumulated waste",
      "Prep before gatherings or a move",
      "Option to switch to recurring service",
    ],
    detail: {
      eyebrow: "Requesting a Quote",
      title: "What to Include When You Request a Quote",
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
        q: "Can you help if waste has built up over winter?",
        a: "Yes. A one-time catch-up cleanup is a good fit when waste has accumulated, such as after a long Michigan winter. Tell us roughly how long it's been when you request a quote.",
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
    h1: "Same-Day Dog Poop Removal in Clinton Township, MI",
    eyebrow: "Subject to Availability",
    shortDescription:
      "Need your yard cleaned up quickly? Call to check same-day availability. We're open seven days a week, 8 AM to 4 PM.",
    metaTitle: "Same-Day Dog Poop Removal in Clinton Township | Paws & Pickup",
    metaDescription:
      "Need dog poop removed quickly? Call Paws & Pickup to check same-day pet waste cleanup availability in Clinton Township and Macomb County.",
    ctaLabel: "Call to Check Availability",
    primaryCta: "call",
    explanation: {
      title: "A Quick Turnaround When Plans Change",
      body: "Company is coming over or the yard simply got away from you. When you need pet waste removed quickly, call us and we'll do our best to fit you in.\n\nSame-day cleanups depend on our schedule for the day, so availability isn't guaranteed, and this isn't a 24-hour service. The fastest way to find out is to call during business hours. We're open Monday through Sunday, 8 AM to 4 PM, including weekends.",
    },
    highlights: [
      "Same-day requests when the schedule allows",
      "Last-minute and urgent cleanups",
      "Open seven days a week, 8 AM to 4 PM",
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
          body: "We're open Saturday and Sunday during business hours, so weekends are worth a call.",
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
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
    ],
    benefits: [
      {
        title: "Quick Help When Plans Change",
        description:
          "Last-minute event or unexpected guests? Reach out and we'll see what's possible.",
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
        a: "No. We're open Monday through Sunday, 8 AM to 4 PM. Same-day requests are handled within those hours when the schedule allows.",
      },
      {
        q: "What's the fastest way to request an urgent cleanup?",
        a: 'Call (313) 300-0810 during business hours. You can also submit the quote form and choose "Same-day or emergency cleanup," but a call is quicker for same-day requests.',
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
    h1: "Full Yard Dog Waste Cleanup in Macomb County, MI",
    eyebrow: "Front, Back & Side Yards",
    shortDescription:
      "Dog waste cleanup for the whole residential property: backyards, front lawns, side yards, fence lines and other outdoor areas.",
    metaTitle: "Full Yard Dog Waste Cleanup in Macomb County | Paws & Pickup",
    metaDescription:
      "Full yard dog waste cleanup for front yards, backyards, side yards and fence lines in Macomb County and Clinton Township. Request a quote.",
    ctaLabel: "Get My Full Yard Cleanup Quote",
    primaryCta: "quote",
    explanation: {
      title: "The Whole Property, Not Just One Corner of the Yard",
      body: "Dogs don't confine themselves to one spot. Waste ends up along fence lines, beside the house, near the driveway and out front where the neighbors walk by.\n\nA full yard cleanup covers the applicable outdoor areas of your residential property. It's a good fit when you want the whole property dealt with, including larger lots with more ground to cover. Tell us which areas matter most when you request a quote.",
    },
    highlights: [
      "Front-yard cleanup",
      "Backyard cleanup",
      "Side-yard cleanup",
      "Fence lines and other applicable areas",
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
          body: "More ground to cover means more to keep up with. Describe the size and layout and we'll plan around it.",
        },
      ],
    },
    alsoSee: [
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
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
        title: "Describe Your Property",
        description:
          "Tell us about your front, back and side yards and any areas that need extra attention.",
      },
      {
        number: "02",
        title: "Confirm the Plan",
        description: "We'll go over the details and scheduling with you before the visit.",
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
        a: "Front yards, backyards, side yards, fence lines and other applicable outdoor areas of residential properties. Tell us about your property when you request a quote.",
      },
      {
        q: "How do I describe my property's layout?",
        a: "In the quote form's details box, mention which areas need attention (front, back, side), roughly how large the yard is and anything notable about its layout, such as fenced sections.",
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
    metaDescription:
      "Pooper scooper service for multi-dog households in Macomb County and Clinton Township. Flexible pickup schedules and catch-up cleanups. Request a quote.",
    ctaLabel: "Get My Multi-Dog Quote",
    primaryCta: "quote",
    explanation: {
      title: "More Dogs, More to Keep Up With",
      body: "More dogs means more waste, and a yard can get away from you fast. Households with two, three or more dogs often look at more frequent visits so the yard stays comfortable to use.\n\nTell us how many dogs you have (the quote form offers 1, 2, 3 or 4 or more) and we'll help you find a schedule that makes sense for your home. Your quote is based on your household's needs.",
    },
    highlights: [
      "Households with 2, 3 or 4+ dogs",
      "Twice-weekly and weekly schedules available",
      "One-time catch-up cleanups",
      "Personalized quotes for your household",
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
          title: "A Personalized Quote",
          body: "Tell us about your dogs and your yard and we'll build the quote around your household.",
        },
      ],
    },
    alsoSee: [
      { label: "recurring dog poop pickup", href: "/services/recurring-pet-waste-removal" },
      { label: "one-time yard cleanup", href: "/services/one-time-yard-cleanup" },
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
        q: "Do you service households with more than one dog?",
        a: "Yes. We work with single-dog and multi-dog households. Tell us how many dogs you have when you request a quote.",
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
        a: "The form offers 1 dog, 2 dogs, 3 dogs or 4 or more dogs. Whatever your household looks like, tell us in the details box and we'll take it from there.",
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
