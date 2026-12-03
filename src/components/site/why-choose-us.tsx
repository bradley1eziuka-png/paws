import { CalendarClock, Dog, Home, MapPin, Repeat, Sun } from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: CalendarClock,
    title: "Flexible Scheduling Options",
    description: "Weekly, twice-weekly, biweekly or monthly visits, built around your household.",
  },
  {
    icon: Home,
    title: "Locally Owned & Operated",
    description: "Based in Clinton Township and proud to serve our Macomb County neighbors.",
  },
  {
    icon: Repeat,
    title: "One-Time & Recurring Cleanups",
    description: "Need one visit or ongoing service? Choose what works for you.",
  },
  {
    icon: Dog,
    title: "Single-Dog & Multi-Dog Households",
    description: "Whether you have one pup or a pack, we'll help find the right fit.",
  },
  {
    icon: MapPin,
    title: "Cleanup Throughout Residential Yards",
    description: "Front yards, backyards, side yards and other applicable areas.",
  },
  {
    icon: Sun,
    title: "Open Seven Days a Week",
    description: "We're available Monday through Sunday, 8 AM to 4 PM.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="More Time With Your Dog. Less Time Cleaning Up."
          description="Pet waste removal built around the way you and your dogs actually live."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-link/40 hover:shadow-[0_20px_45px_-22px_rgba(16,57,31,0.3)]"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-primary">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-primary">
                  {reason.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
