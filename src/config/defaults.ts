// ───────────────────────────────────────────────────────────────────────────
// Default copy for the Paws & Pickup site. Any field can be overridden in
// site.config.json → content. Only facts supplied by the business belong here:
// no reviews, ratings, pricing, guarantees, licensing/insurance claims, or
// customer/cleanup counts.
// ───────────────────────────────────────────────────────────────────────────

export const DEFAULT_CONTENT = {
  hero: {
    eyebrow: "Your Local Macomb County Pooper Scooper Service",
    headline: "Dog Poop Removal in Clinton Township & Macomb County, MI",
    subheadline:
      "Love your dog, but hate cleaning up after them? Paws & Pickup keeps your yard cleaner with weekly dog poop pickup, flexible recurring service and one-time cleanups. Spend more time enjoying your backyard and leave the dirty work to us.",
  },
  about: {
    eyebrow: "About Paws & Pickup",
    title: "Meet Your Local Clinton Township Pooper Scooper",
    body: "Paws & Pickup is a locally owned pet waste removal business founded by Denzel Banks in Clinton Township, Michigan. We help local dog owners take one more chore off their to-do list with flexible dog poop pickup and residential yard cleanup services.\n\nWhether you have one dog or several, need help catching up after a Michigan winter or want regular visits throughout the month, we'll help you find a service schedule that makes sense for your home.\n\nWe're based right here in Clinton Township and serve homeowners throughout Macomb County and surrounding communities.",
    badgeTitle: "Locally Owned",
    badgeText: "Founded by Denzel Banks",
  },
  faqs: [
    {
      q: "How often should I schedule dog poop removal?",
      a: "It depends on your yard and how many dogs you have. Weekly pickup is a practical starting point for many households, twice-weekly pickup suits busier yards or multiple dogs, and biweekly or monthly pickup works when you need less frequent help. Tell us about your household in the quote form and we'll help you choose.",
    },
    {
      q: "Do you offer weekly pooper scooper service?",
      a: "Yes. Weekly dog poop pickup is one of our recurring options, along with twice-weekly, biweekly and monthly service. See our recurring pet waste removal page for how the schedules compare.",
    },
    {
      q: "Can I book a one-time cleanup?",
      a: "Yes. One-time yard cleanups are available if you don't want ongoing service, and you can switch to a recurring schedule later if you'd like regular visits.",
    },
    {
      q: "Can you help if dog waste has accumulated over winter?",
      a: "Yes. A one-time catch-up cleanup is a good fit when waste has built up, such as after a Michigan winter. Let us know roughly how long it's been and how large the yard is when you request a quote.",
    },
    {
      q: "Do you clean yards with multiple dogs?",
      a: "Yes. We work with single-dog and multi-dog households. Tell us how many dogs you have so we can suggest a pickup schedule that fits.",
    },
    {
      q: "Which parts of my yard can you clean?",
      a: "We clean front yards, backyards, side yards and other applicable outdoor areas of residential properties. Describe your property's layout in the quote form and we'll go over it with you.",
    },
    {
      q: "How do I request a quote?",
      a: "Fill out the quote form on this page, call us at (313) 300-0810 or email paws2pickup@gmail.com. Share your city or ZIP code, how many dogs you have and the service you're interested in.",
    },
    {
      q: "What information should I provide when requesting a quote?",
      a: "Your name, phone number, city or ZIP code, number of dogs and the service you want. Email is optional. In the details box, add anything useful, such as which areas of the yard need attention, how long it's been since the last cleanup or how often you'd like service.",
    },
    {
      q: "Do you serve my city?",
      a: "We're based in Clinton Township and serve Clinton Township, Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica. If you're nearby and don't see your city, call or send a quote request and we'll let you know.",
    },
    {
      q: "Is same-day dog poop removal available?",
      a: "Same-day service is available when our schedule allows, so it isn't guaranteed. Call (313) 300-0810 during business hours to check availability for the day. It is not a 24-hour service.",
    },
    {
      q: "What are your business hours?",
      a: "We're open Monday through Sunday, 8 AM to 4 PM.",
    },
  ],
  footerBlurb:
    "Locally owned pet waste removal serving Clinton Township, Macomb County and surrounding communities. Recurring pickup and one-time yard cleanups, seven days a week.",
  finalCta: {
    title: "Your Dog Does the Business. We'll Handle the Rest.",
    body: "Ready to spend less time picking up after your dog? Request a personalized pet waste removal quote from your local Clinton Township pooper scooper service today.",
  },
  seo: {
    title: "Dog Poop Removal in Clinton Township, MI | Paws & Pickup",
    description:
      "Weekly dog poop pickup, recurring pet waste removal and one-time yard cleanups in Clinton Township and Macomb County, MI. Request a quote.",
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
