import { ChevronRight } from "lucide-react";

import { GOOGLE_RATING } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { GoogleG, Stars } from "./review-carousel";

// Hero trust link to the on-page Google reviews section (#reviews). A solid white
// pill so the stars and text stay readable on any part of the hero photo. The
// rating and count come only from GOOGLE_RATING (src/lib/reviews.ts); if that is
// null it reads "Read Our Google Reviews" with no numbers.
export function GoogleReviewsBadge({ source, className }: { source: string; className?: string }) {
  const label = GOOGLE_RATING
    ? `${GOOGLE_RATING.value} on Google · ${GOOGLE_RATING.count} Reviews`
    : "Read Our Google Reviews";
  return (
    <a
      href="#reviews"
      data-cta-source={source}
      className={cn(
        "group inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-3xl border border-white bg-white py-1 pl-3 sm:py-1.5 pr-2.5 text-[0.82rem] font-extrabold leading-tight text-[#202124] shadow-[0_6px_20px_-6px_rgba(0,0,0,0.5)] transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary min-[400px]:text-[0.95rem] sm:text-base",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1.5">
        <Stars decorative className="gap-px [&_svg]:size-4 sm:[&_svg]:size-5" />
        <GoogleG className="size-4 shrink-0 sm:size-5" />
      </span>
      <span className="inline-flex items-center gap-1">
        <span>
          {label}
          <span className="sr-only">{GOOGLE_RATING ? ", read our Google reviews" : ""}</span>
        </span>
        <ChevronRight
          className="size-4 shrink-0 text-[#188038] transition-transform group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </a>
  );
}
