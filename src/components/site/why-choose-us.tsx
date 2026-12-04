import { CalendarClock, Clock, Dog, Home, Repeat, Sun } from "lucide-react";

import { SectionHeading } from "./section-heading";

const REASONS = [
  {
    icon: Clock,
    title: "Save Time on an Unpleasant Chore",
    description:
      "Picking up after your dog is nobody's favorite part of the week. Hand it off and spend that time on something you'd rather be doing.",
  },
  {
    icon: Sun,
    title: "Enjoy Your Backyard Again",
    description:
      "Step outside, let the kids and dogs play and relax without constantly checking where you step.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Pickup Frequencies",
    description:
      "Weekly, twice-weekly, biweekly or monthly visits, so the schedule matches your yard instead of the other way around.",
  },
  {
    icon: Dog,
    title: "Help for Multi-Dog Households",
    description:
      "More dogs means more to keep up with. We'll help you choose a schedule that fits a busier yard.",
  },
  {
    icon: Repeat,
    title: "Catch-Up Cleanups",
    description:
      "If waste has piled up, whether after a long winter or a busy few months, a one-time cleanup gets you back on track.",
  },
  {
    icon: Home,
    title: "Work With a Local Business",
    description:
      "Paws & Pickup is owned by Denzel Banks and based in Clinton Township. When you call, you're talking to a local business.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A Cleaner Backyard Without Another Chore"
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
