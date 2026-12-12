import { ChevronRight } from "lucide-react";

import { GOOGLE_RATING } from "@/lib/reviews";
import { cn } from "@/lib/utils";
import { GoogleG, Stars } from "./review-carousel";

// Compact hero trust link to the on-page Google reviews section (#reviews).
// Shows the numeric rating only while GOOGLE_RATING is set (verified by hand, see
// src/lib/reviews.ts); otherwise it reads "Read Our Google Reviews". Never
// shows a review count.
export function GoogleReviewsBadge({ source, className }: { source: string; className?: string }) {
  return (
    <a
      href="#reviews"
      data-cta-source={source}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 py-1.5 pl-3 pr-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary",
        className,
      )}
    >
      <Stars decorative className="[&_svg]:size-4" />
      <GoogleG className="size-4 shrink-0" />
      <span>
        {GOOGLE_RATING ? `${GOOGLE_RATING.value} on Google` : "Read Our Google Reviews"}
        <span className="sr-only">, read our Google reviews</span>
      </span>
      <ChevronRight
        className="size-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </a>
  );
}
