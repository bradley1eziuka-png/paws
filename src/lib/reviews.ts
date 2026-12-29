// ───────────────────────────────────────────────────────────────────────────
// Customer reviews shown on the website.
//
// These are genuine Google reviews copied into the site by hand. They do NOT
// update automatically and the site is not connected to Google in any way:
// when reviews should change, edit this file.
//
//  • Text is reproduced exactly as the customer wrote it (typos, spacing and
//    emoji included). Do not edit, shorten or add keywords.
//  • Excluded on purpose: the owner's own review, any review with a conflict of
//    interest, and star-only ratings that have no written text.
//  • No dates are stored on purpose; relative dates ("5 days ago") go stale.
//  • These are NOT used for Review / AggregateRating structured data (self-serving
//    review markup is against Google's guidelines for LocalBusiness).
//  • GOOGLE_RATING below is the ONLY place the overall rating and review count
//    are stored; every page reads them from there. Never type them elsewhere
//    (`npm run check` enforces this).
//
// Order matters: the first three are the ones visible on desktop, so they lead
// with the reviews that say the most about the experience.
// ───────────────────────────────────────────────────────────────────────────
export interface CustomerReview {
  name: string;
  /** 1–5; every current review is 5. */
  rating: 5;
  text: string;
  /** True when only the complete visible part of a longer review is shown. */
  excerpt?: true;
}

export const REVIEWS: CustomerReview[] = [
  {
    name: "Marcus Ellis",
    rating: 5,
    text: "Excellent service! They do a fantastic job keeping our yard clean. They’re reliable, professional, and always do a thorough job.I highly recommend their service to anyone looking for a dependable and affordable dog poop cleanup company.",
  },
  {
    name: "Lucinda Mantel",
    rating: 5,
    text: "Love this company. Always show up on schedule times and does a great. Really great guy. I can leave my gate open for him if I am not home. He comes does his job and he just closes back up when he is done. I would highly recommend him to everyone",
  },
  {
    name: "Khalid Nasralla",
    rating: 5,
    text: "They do wonderful work. Great communications! The best dog waste removal company in metro Detroit!",
  },
  {
    name: "Mignon",
    rating: 5,
    text: "Paws & Pickup staff was timely, friendly, affordable and kind . I am so grateful for their service and we need this business for our community! ✅",
  },
  {
    name: "Journey Hudgens",
    rating: 5,
    text: "The service was great! Communication was well and I was highly satisfied with the work that was done. I have a semi busy schedule so this helped a lot with keeping my lawn clean and well kept.",
  },
  {
    name: "Prettyface Ki",
    rating: 5,
    // The source screenshot was cut off; only the complete visible sentences are
    // used. Replace with the full text if it can be verified on Google.
    text: "I absolutely love Paws & Pickup! 🐾❤️ The service is great, reliable, and professional. I appreciate the hard work and dedication that goes into making sure everything is taken care of.",
    excerpt: true,
  },
  {
    name: "Teyonce' W",
    rating: 5,
    text: "Excellent service. Very professional and great communication. Highly recommend!",
  },
  {
    name: "Sarah Awan",
    rating: 5,
    text: "Great service! He was professional, reliable, and did a really good job. I definitely recommend Paws & Pickup!",
  },
  {
    name: "Sam Green",
    rating: 5,
    text: "Paws and pick up service is exceptional! Excellent communication and friendly customer service! Highly recommend!",
  },
  {
    name: "Ariel White",
    rating: 5,
    text: "I love this service he comes get the job completed done no problem always so pleased",
  },
  {
    name: "Sam Irby",
    rating: 5,
    text: "Excellent service. Punctual and reasonably priced",
  },
  {
    name: "Allen Harris",
    rating: 5,
    text: "On time do great work very professional",
  },
  {
    name: "Charlie Adisa Swint-Cook",
    rating: 5,
    text: "Very professional, and punctual",
  },
  {
    name: "Daren Hudechek",
    rating: 5,
    text: "Professional and reliable service",
  },
  {
    name: "Justin Barr",
    rating: 5,
    text: "He did an awesome job",
  },
];

// Google Maps page for the business (resolves to the Paws & Pickup listing and
// its Reviews tab). Built from the place's CID, which comes from the owner's
// review link; checked in a browser on 2026-12-11. The plain
// google.com/search?q=… URL was not used because Google serves bots a CAPTCHA
// there, so it could not be verified.
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps?cid=3657779941570519419";

// Owner-supplied "write a review" short link.
export const GOOGLE_WRITE_REVIEW_URL = "https://g.page/r/CXsh3CN6C8MyEBM/review";

// Overall Google rating and review count for the main Google Business Profile.
// Both were supplied by the business owner from the profile itself on
// `verifiedOn` (the public Maps page does not always show the count to
// automated browsers, so the count could not be cross-checked independently).
// They are typed in by hand and do not sync with Google, so UPDATE THEM
// whenever the profile changes. If they can no longer be trusted, set
// GOOGLE_RATING to null and the hero falls back to "Read Our Google Reviews".
//
// `count` is the profile's total INCLUDING star-only ratings, so it is larger
// than the number of written reviews in REVIEWS. Reviews on other (duplicate)
// profiles are not included; do not raise the count until Google has merged
// them and the merged total has been checked.
// `npm run check` reminds you when `verifiedOn` is more than 90 days old.
export const GOOGLE_RATING: { value: string; count: number; verifiedOn: string } | null = {
  value: "5.0",
  count: 21,
  verifiedOn: "2026-12-22",
};

// Hero badge wording. Owner-supplied (Dec 29 2026): the profile now has 26 five-star
// reviews, shown as "25+" for headroom. Hand-typed like GOOGLE_RATING, no sync.
// The review summary and final-CTA line still read GOOGLE_RATING.
export const HERO_BADGE_LABEL = "25+ 5 Star Reviews";
