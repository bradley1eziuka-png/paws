import { ArrowRight, ExternalLink } from "lucide-react";

import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, REVIEWS } from "@/lib/reviews";
import { ctaButton } from "./buttons";
import { QuoteCta } from "./quote-cta";
import { GoogleG, ReviewCarousel, Stars } from "./review-carousel";
import { SectionHeading } from "./section-heading";

// Reusable Google reviews block (homepage today; drop it on any page later).
// Review text lives in src/lib/reviews.ts. This is plain page content: no
// Review / AggregateRating schema, no widget, no API calls.
export function ReviewsSection({ source = "reviews" }: { source?: string }) {
  return (
    <section id="reviews" className="section-pad scroll-mt-24 border-b border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Google Reviews"
          title="Trusted by Local Dog Owners"
          description="See what our customers have to say about Paws & Pickup and our professional pet waste removal services."
        />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold text-[#3c4043]">
          <Stars rating={5} />
          <span className="inline-flex items-center gap-1.5">
            <GoogleG className="size-4" />
            Google customer reviews
          </span>
        </div>

        <div className="mt-10">
          <ReviewCarousel reviews={REVIEWS} label="Google customer reviews" />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Selected customer reviews from Google, shown as written.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-source={`${source}-read`}
            className={ctaButton({ variant: "solid", size: "md" })}
          >
            Read Our Google Reviews
            <ExternalLink aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a
            href={GOOGLE_WRITE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-cta-source={`${source}-write`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-primary/30 bg-white px-6 text-[0.95rem] font-bold tracking-tight text-primary transition-colors hover:border-primary hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Leave Us a Google Review
            <ExternalLink className="size-4" aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        <div className="mt-10 flex justify-center border-t border-border pt-10">
          <QuoteCta source={`${source}-estimate`} variant="lime" size="lg">
            Get My Free Estimate
            <ArrowRight className="size-4" />
          </QuoteCta>
        </div>
      </div>
    </section>
  );
}
