import { ArrowRight, ExternalLink } from "lucide-react";

import { GOOGLE_RATING, GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, REVIEWS } from "@/lib/reviews";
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

        {GOOGLE_RATING ? (
          <div
            role="group"
            aria-label={`Google rating: ${GOOGLE_RATING.value} out of 5, based on ${GOOGLE_RATING.count} Google reviews`}
            className="mx-auto mt-8 flex w-fit max-w-full flex-col items-center gap-x-5 gap-y-2 rounded-2xl border border-[#dadce0] bg-white px-6 py-4 text-center shadow-[0_1px_3px_rgba(60,64,67,0.15),0_1px_2px_rgba(60,64,67,0.1)] sm:flex-row sm:text-left"
          >
            <GoogleG className="size-9 shrink-0" />
            <div aria-hidden>
              <p className="font-display text-3xl font-black leading-none text-[#202124]">
                {GOOGLE_RATING.value}{" "}
                <span className="text-base font-bold text-[#5f6368]">out of 5</span>
              </p>
              <Stars decorative className="mt-1.5 justify-center sm:justify-start [&_svg]:size-6" />
            </div>
            <p
              aria-hidden
              className="text-[0.95rem] font-semibold text-[#3c4043] sm:border-l sm:border-[#dadce0] sm:pl-5"
            >
              Based on {GOOGLE_RATING.count} Google reviews
            </p>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm font-semibold text-[#3c4043]">
            <Stars rating={5} />
            <span className="inline-flex items-center gap-1.5">
              <GoogleG className="size-4" />
              Google customer reviews
            </span>
          </div>
        )}

        <div className="mt-10">
          <ReviewCarousel reviews={REVIEWS} label="Google customer reviews" />
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Customer reviews from Google, shown as written. Reviews are added to this page by hand.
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
