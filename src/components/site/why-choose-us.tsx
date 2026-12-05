import {
  CalendarClock,
  ClipboardCheck,
  FileX2,
  Home,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import { SectionHeading } from "./section-heading";

// Owner-confirmed differentiators only. "Clean Equipment" says exactly what was
// confirmed (equipment is cleaned between uses) and nothing more specific.
const REASONS = [
  {
    icon: FileX2,
    title: "No Contracts",
    description:
      "Enjoy recurring dog poop pickup without being locked into a long-term agreement. Cancel anytime.",
  },
  {
    icon: ClipboardCheck,
    title: "Free Estimates",
    description: "Receive a personalized estimate based on your household and yard cleanup needs.",
  },
  {
    icon: Sparkles,
    title: "Clean Equipment",
    description: "Equipment is cleaned between uses.",
  },
  {
    icon: MessageSquareText,
    title: "Stay Informed",
    description:
      "Receive a text when Paws & Pickup arrives and another when your cleanup is complete.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Service",
    description:
      "Choose from weekly, twice-weekly, biweekly, monthly and one-time cleanup options.",
  },
  {
    icon: Home,
    title: "Local, Personal Service",
    description: "Work with a locally owned business based in Clinton Township.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="More Than a Cleaner Yard"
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
