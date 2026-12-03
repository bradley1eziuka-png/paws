// ───────────────────────────────────────────────────────────────────────────
// Default copy for the Paws & Pickup site. Any field can be overridden in
// site.config.json → content. Only facts supplied by the business belong here:
// no reviews, ratings, pricing, guarantees, licensing/insurance claims, or
// customer/cleanup counts.
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Locally Owned & Operated in Clinton Township, MI",
    headline: "Professional Dog Poop Removal in Macomb County, MI",
    subheadline:
      "Enjoy a cleaner yard without the dirty work. Paws & Pickup provides reliable pet waste removal with flexible recurring service and one-time cleanups throughout Clinton Township, Macomb County and surrounding communities.",
  },
  about: {
    eyebrow: "About Paws & Pickup",
    title: "Your Local Partner for a Cleaner Yard",
    body: "Paws & Pickup is a locally owned pet waste removal business based in Clinton Township, Michigan. We help dog owners throughout Macomb County and surrounding communities spend less time cleaning up after their pets and more time enjoying their outdoor spaces.\n\nWhether you need a one-time cleanup or regular visits, we offer flexible service options designed around your household and your schedule.",
    badgeTitle: "Locally Owned",
    badgeText: "Clinton Township, MI",
  },
  faqs: [
    {
      q: "How often can I schedule dog poop removal?",
      a: "Recurring service is available weekly, twice-weekly, biweekly or monthly, so you can choose the schedule that fits your yard and your dogs. If you're not sure which is right, tell us about your household in the quote form and we'll help you decide.",
    },
    {
      q: "Do you offer one-time cleanups?",
      a: "Yes. One-time yard cleanups are available for homeowners who need occasional or seasonal service, or who want to catch up on accumulated pet waste.",
    },
    {
      q: "Can you clean yards with multiple dogs?",
      a: "Yes. We service single-dog and multi-dog households. Let us know how many dogs you have when you request a quote so we can recommend a schedule that fits.",
    },
    {
      q: "Do you offer same-day service?",
      a: "We offer same-day and emergency cleanups when our schedule allows. Availability varies, so call (313) 300-0810 as early as you can and we'll let you know what's possible.",
    },
    {
      q: "Which areas do you serve?",
      a: "We're based in Clinton Township and serve Macomb County and surrounding communities, including Clinton Township, Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica.",
    },
    {
      q: "How do I request a quote?",
      a: "Fill out the quote form on this page with your contact details, number of dogs and the service you're interested in, or call us at (313) 300-0810 or email paws2pickup@gmail.com.",
    },
    {
      q: "What are your business hours?",
      a: "We're open Monday through Sunday, 8 AM to 4 PM.",
    },
  ],
  footerBlurb:
    "Locally owned pet waste removal serving Clinton Township, Macomb County and surrounding communities. Recurring pickup and one-time yard cleanups, seven days a week.",
  finalCta: {
    title: "Ready to Take Back Your Yard?",
    body: "Leave the dirty work to Paws & Pickup. Contact us today to find the right pet waste removal service for your home.",
  },
  seo: {
    title: "Dog Poop Removal in Clinton Township, MI | Paws & Pickup",
    description:
      "Paws & Pickup offers dog poop removal in Clinton Township, Macomb County and surrounding areas. Recurring pickup and one-time yard cleanups. Request a quote today.",
  },
} as const;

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
