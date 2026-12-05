import { CalendarClock } from "lucide-react";

import { SEASON } from "@/lib/season";

// One-line availability statement for hero areas. Renders nothing in season.
export function SeasonNotice({ className = "" }: { className?: string }) {
  if (!SEASON.availability) return null;
  return (
    <p
      className={
        "mx-auto mt-5 inline-flex max-w-xl items-start gap-2 rounded-2xl border border-white/25 bg-white/10 px-4 py-2.5 text-left text-sm font-bold leading-snug text-white backdrop-blur-sm " +
        className
      }
    >
      <CalendarClock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
      {SEASON.availability}
    </p>
  );
}
