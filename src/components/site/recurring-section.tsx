import { ArrowRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Homepage spotlight for recurring service, the core of the business model.
// Describes the four pickup frequencies without pricing, contracts or policies.
const FREQUENCIES = [
  {
    name: "Weekly",
    body: "A practical starting point for many households.",
  },
  {
    name: "Twice-Weekly",
    body: "Suited to busier yards or households with multiple dogs.",
  },
  {
    name: "Biweekly",
    body: "For households that need less frequent help keeping up.",
  },
  {
    name: "Monthly",
    body: "Occasional help for lighter cleanup needs.",
  },
];

export function RecurringSection() {
  if (!isServiceEnabled("recurring")) return null;
  const recurring = SERVICES.recurring;
  return (
    <section id="recurring" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Recurring Pickup"
          title="Never Worry About Weekly Dog Poop Cleanup Again"
          description="Pick the visit frequency that fits your yard. Not sure which one to choose? Tell us about your household and we'll help you decide."
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FREQUENCIES.map((f) => (
            <li
              key={f.name}
              className="rounded-2xl border border-border bg-card p-6 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
            >
              <h3 className="font-display text-lg font-extrabold tracking-tight text-primary">
                {f.name} Pickup
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{f.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/#quote" className={ctaButton({ variant: "lime", size: "lg" })}>
            Get My Recurring Pickup Quote
            <ArrowRight className="size-4" />
          </a>
          <a href={recurring.path} className={ctaButton({ variant: "solid", size: "lg" })}>
            See Recurring Pickup Details
          </a>
        </div>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Prefer to talk it through?{" "}
          <a href={BUSINESS_PHONE_TEL} className="font-bold text-primary hover:text-link">
            <Phone className="mr-1 inline size-3.5" aria-hidden />
            Call {BUSINESS_PHONE}
          </a>
        </p>
      </div>
    </section>
  );
}
