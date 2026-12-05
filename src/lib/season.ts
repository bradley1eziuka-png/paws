// ───────────────────────────────────────────────────────────────────────────
// Seasonal operations, derived from site.config.json → season. Every seasonal
// string on the site comes from here, so reopening is a one-line change
// (set season.offseason to false) with no copy hunting.
//
// Nothing here is date-driven: the site never switches to "open" by itself,
// because the owner has confirmed a month but not a specific reopening day.
// None of this touches indexing, canonicals or the sitemap.
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";

const s = siteConfig.season;

const month = s.reopeningMonth.trim();
/** "March 2027" (or "March", or "spring" if nothing is configured). */
const reopening = [month, s.reopeningYear].filter(Boolean).join(" ") || "spring";
const monthOrSpring = month || "spring";
const offseason = s.offseason;
const advanceBooking = offseason && s.advanceBookingAvailable;

function announcement() {
  if (s.announcement.trim()) return s.announcement.trim();
  if (advanceBooking)
    return `Advance Booking Requests Open for ${reopening} — Get Your Free Estimate`;
  if (offseason) return `Closed for Winter — Regular Service Resumes ${reopening}`;
  return "";
}

function announcementShort() {
  if (s.announcementShort.trim()) return s.announcementShort.trim();
  if (advanceBooking) return `Booking Requests Open for ${reopening}`;
  return announcement();
}

export const SEASON = {
  /** True while the business is closed for winter. */
  offseason,
  /** Offseason AND advance-booking inquiries are welcome. */
  advanceBooking,
  /** "March 2027" */
  reopening,
  /** "March" (falls back to "spring") */
  reopeningMonth: monthOrSpring,
  /** Same-day / emergency cleanups can only be requested in season. */
  sameDayAvailable: !offseason,
  announcement: announcement(),
  announcementShort: announcementShort(),
  /** Label for the advance-booking CTAs (an inquiry, never a confirmed booking). */
  ctaLabel:
    s.ctaLabel.trim() || (offseason ? "Request My Spring Estimate" : "Get My Free Estimate"),
  /** One-line availability statement used in notices. */
  availability: offseason
    ? advanceBooking
      ? `Regular service resumes in ${monthOrSpring}. Advance booking inquiries are welcome.`
      : `Closed for winter. Regular service resumes in ${monthOrSpring}.`
    : "",
  /** Appended to the homepage hero description. */
  heroLead: advanceBooking
    ? ` Request your free estimate today and get ahead of the ${reopening} season.`
    : " Request your free estimate today.",
  /** Hero "At a Glance" seasonal line (offseason only). */
  glanceTitle: `Spring Service Begins in ${monthOrSpring}`,
  glanceNote: advanceBooking
    ? `Regular service is paused for winter. Advance booking requests are welcome for ${reopening}.`
    : `Regular service is paused for winter and resumes in ${monthOrSpring}.`,
  /** Appended to the final CTA body. */
  heroSuffix: advanceBooking ? ` Advance booking requests are open for ${monthOrSpring}.` : "",
} as const;
