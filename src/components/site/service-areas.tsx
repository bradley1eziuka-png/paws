import { ArrowRight, MapPin } from "lucide-react";

import { SERVICE_AREAS } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Clean grid of every confirmed service area. Used on the homepage (compact)
// and on the /service-areas hub page.
export function ServiceAreas({
  compact = false,
  headingAs = "h2",
}: {
  compact?: boolean;
  headingAs?: "h1" | "h2";
}) {
  if (SERVICE_AREAS.length === 0) return null;
  return (
    <section id="service-areas" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          as={headingAs}
          eyebrow="Service Areas"
          title="Proudly Serving Macomb County & Surrounding Communities"
          description="Based in Clinton Township, Paws & Pickup provides pet waste removal for homes in these communities."
        />

        <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {SERVICE_AREAS.map((area) => (
            <li
              key={area}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 font-bold text-primary shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-accent">
                <MapPin className="size-4" aria-hidden />
              </span>
              {area}
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
          Not sure whether we cover your address? Call or send a quote request and we'll let you
          know.
        </p>

        {compact && (
          <div className="mt-8 flex justify-center">
            <a href="/service-areas" className={ctaButton({ variant: "solid", size: "md" })}>
              View Service Areas
              <ArrowRight className="size-4" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
