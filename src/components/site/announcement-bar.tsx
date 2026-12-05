import { ArrowRight } from "lucide-react";

import { SEASON } from "@/lib/season";
import { SPRING_OPTION } from "@/lib/services-data";
import { QuoteCta } from "./quote-cta";

// Slim seasonal announcement. It sits just under the fixed header (top-20) as
// part of the page, so it scrolls away instead of stacking on the sticky nav.
// Text and visibility come from site.config.json → season.
export function AnnouncementBar() {
  if (!SEASON.announcement) return null;
  return (
    <div className="absolute inset-x-0 top-20 z-40 bg-accent text-primary">
      <QuoteCta
        source="announcement-bar"
        {...(SEASON.advanceBooking && { service: SPRING_OPTION })}
        className="mx-auto flex min-h-9 max-w-7xl items-center justify-center gap-2 px-4 py-1.5 text-center text-xs font-extrabold leading-tight hover:underline sm:text-sm"
      >
        <span className="sm:hidden">{SEASON.announcementShort}</span>
        <span className="hidden sm:inline">{SEASON.announcement}</span>
        <ArrowRight className="size-3.5 shrink-0" aria-hidden />
      </QuoteCta>
    </div>
  );
}
