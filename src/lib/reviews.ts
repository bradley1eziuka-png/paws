// ───────────────────────────────────────────────────────────────────────────
// Customer reviews shown on the website.
//
// These are genuine Google reviews copied into the site by hand. They do NOT
// update automatically: when new reviews should appear, add them here.
//
//  • Text is reproduced exactly as the customer wrote it (typos and all). Do not
//    edit, shorten or add keywords.
//  • The owner's own review is intentionally excluded.
//  • No dates are stored on purpose; relative dates ("5 days ago") go stale.
//  • These are NOT used for Review / AggregateRating structured data (self-serving
//    review markup is against Google's guidelines for LocalBusiness).
//  • The total Google review count is deliberately not hard-coded anywhere.
//
// Order matters: the first three are the ones visible on desktop, so they lead
// with the reviews that say the most about the experience.
// ───────────────────────────────────────────────────────────────────────────
export interface CustomerReview {
  name: string;
  /** 1–5; every current review is 5. */
  rating: 5;
  text: string;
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
    name: "Journey Hudgens",
    rating: 5,
    text: "The service was great! Communication was well and I was highly satisfied with the work that was done. I have a semi busy schedule so this helped a lot with keeping my lawn clean and well kept.",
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
    name: "Daren Hudechek",
    rating: 5,
    text: "Professional and reliable service",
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

// Overall Google rating shown in the hero badge. Read from the business's
// Google Maps listing (every review is the top rating). It is typed in by
// hand and does not sync, so RE-CHECK IT whenever a review is added; if it can
// no longer be verified, hero badge falls back to "Read Our Google Reviews"
// (set GOOGLE_RATING to null). The review COUNT is deliberately never shown.
// `npm run check` reminds you when `verifiedOn` is more than 90 days old.
export const GOOGLE_RATING: { value: string; verifiedOn: string } | null = {
  value: "5.0",
  verifiedOn: "2026-12-12",
};
