import { ArrowRight, MapPin } from "lucide-react";

import { SERVICE_AREAS } from "@/lib/site-config";
import { CITY_BY_NAME } from "@/lib/cities";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Communities in Wayne County (everything else we serve is in Macomb County).
// Kept explicit so the page never mislabels them as Macomb County.
const WAYNE_COUNTY = ["Grosse Pointe", "Harper Woods"];

const cityName = (area: string) => area.replace(/,\s*[A-Z]{2}$/, "");

function AreaGrid({ areas }: { areas: string[] }) {
  return (
    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
      {areas.map((area) => {
        const page = CITY_BY_NAME[cityName(area)];
        const body = (
          <>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-accent">
              <MapPin className="size-4" aria-hidden />
            </span>
            <span className="flex flex-col">
              {area}
              {page && (
                <span className="flex items-center gap-1 text-xs font-bold text-link">
                  See our local service page
                  <ArrowRight className="size-3" aria-hidden />
                </span>
              )}
            </span>
          </>
        );
        const cls =
          "flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4 font-bold text-primary shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]";
        return (
          <li key={area}>
            {page ? (
              <a href={page.path} className={cls + " transition-colors hover:border-link/50"}>
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// Every confirmed service area, grouped by county. Used on the homepage
// (compact) and on the /service-areas hub page.
export function ServiceAreas({
  compact = false,
  headingAs = "h2",
}: {
  compact?: boolean;
  headingAs?: "h1" | "h2";
}) {
  if (SERVICE_AREAS.length === 0) return null;
  const macomb = SERVICE_AREAS.filter((a) => !WAYNE_COUNTY.includes(cityName(a)));
  const wayne = SERVICE_AREAS.filter((a) => WAYNE_COUNTY.includes(cityName(a)));
  return (
    <section id="service-areas" className="section-pad scroll-mt-24 bg-secondary">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          as={headingAs}
          eyebrow="Service Areas"
          title="Proudly Serving Macomb County & Surrounding Communities"
          description="Based in Clinton Township, Paws & Pickup provides pet waste removal for homes in these communities."
        />

        <h3 className="mb-4 mt-12 font-display text-lg font-extrabold tracking-tight text-primary">
          Macomb County
        </h3>
        <AreaGrid areas={macomb} />

        {wayne.length > 0 && (
          <>
            <h3 className="mb-4 mt-10 font-display text-lg font-extrabold tracking-tight text-primary">
              Neighboring Wayne County Communities
            </h3>
            <AreaGrid areas={wayne} />
          </>
        )}

        <p className="mx-auto mt-8 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
          Not sure whether we cover your address? Call or send a free estimate request and we'll let
          you know.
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
