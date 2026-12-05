import { Clock, Mail, MapPin, Phone } from "lucide-react";

import {
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  LOCATION_LABEL,
} from "@/lib/site-config";
import { SEASON } from "@/lib/season";
import { SectionHeading } from "./section-heading";
import { QuoteFormCard } from "./quote-form";

// Homepage quote section: contact details on the left, the quote form on the
// right. This is the single place the form lives, so every "Get a Quote"
// button on the site points to /#quote.
export function QuoteSection() {
  return (
    <section id="quote" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:pt-6">
          <SectionHeading
            align="left"
            eyebrow="Contact"
            title="Let's Talk About Your Yard"
            description="Tell us about your property and your dogs and we'll follow up with your free estimate. You can also reach us directly by phone or email."
          />

          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={BUSINESS_PHONE_TEL}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-link/50"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <Phone className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                    Call
                  </span>
                  <span className="font-display text-xl font-extrabold text-primary">
                    {BUSINESS_PHONE}
                  </span>
                </span>
              </a>
            </li>
            {BUSINESS_EMAIL && (
              <li>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-link/50"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                      Email
                    </span>
                    <span className="block break-all font-display text-lg font-extrabold text-primary">
                      {BUSINESS_EMAIL}
                    </span>
                  </span>
                </a>
              </li>
            )}
            {BUSINESS_HOURS.length > 0 && (
              <li className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <Clock className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                    Hours
                  </span>
                  {BUSINESS_HOURS.map((row) => (
                    <span key={row.days} className="block font-bold text-primary">
                      {row.days}: {row.hours}
                      {SEASON.offseason && (
                        <span className="font-medium text-muted-foreground"> (service season)</span>
                      )}
                    </span>
                  ))}
                  {SEASON.availability && (
                    <span className="mt-1 block text-sm text-muted-foreground">
                      Closed for winter. {SEASON.availability}
                    </span>
                  )}
                </span>
              </li>
            )}
            {LOCATION_LABEL && (
              <li className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-accent">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-muted-foreground">
                    Based In
                  </span>
                  <span className="font-bold text-primary">{LOCATION_LABEL}</span>
                  <span className="block text-sm text-muted-foreground">
                    Serving Macomb County &amp; surrounding communities
                  </span>
                </span>
              </li>
            )}
          </ul>
        </div>

        <QuoteFormCard />
      </div>
    </section>
  );
}
