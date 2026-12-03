import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { SiteLayout } from "@/components/site/site-layout";
import { ServiceAreas } from "@/components/site/service-areas";
import { FinalCta } from "@/components/site/final-cta";
import { SectionHeading } from "@/components/site/section-heading";
import { ctaButton } from "@/components/site/buttons";
import { SERVICE_LIST } from "@/lib/services-data";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-areas")({
  head: () =>
    pageHead({
      title: "Service Areas: Macomb County, MI Pet Waste Removal | Paws & Pickup",
      description:
        "Paws & Pickup provides dog poop removal in Clinton Township, Roseville, Fraser, Warren, Sterling Heights, Eastpointe, Grosse Pointe, St. Clair Shores, Mount Clemens, Harper Woods and Utica.",
      path: "/service-areas",
    }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <SiteLayout>
      <section id="top" className="bg-primary pb-16 pt-36 text-center sm:pb-20 sm:pt-40">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            as="h1"
            light
            eyebrow="Where We Work"
            title="Pet Waste Removal Service Areas"
            description="Paws & Pickup is based in Clinton Township and serves Macomb County and surrounding communities."
          />
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="/#quote" className={ctaButton({ variant: "lime", size: "lg" })}>
              Get a Quote
              <ArrowRight className="size-4" />
            </a>
            <a
              href={BUSINESS_PHONE_TEL}
              className={ctaButton({ variant: "outlineLight", size: "lg" })}
            >
              <Phone className="size-4" />
              Call {BUSINESS_PHONE}
            </a>
          </div>
        </div>
      </section>

      <ServiceAreas />

      <section className="section-pad bg-background">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <SectionHeading
            eyebrow="Our Services"
            title="Every Service Is Available Across Our Service Area"
            description="Choose recurring pickup, a one-time cleanup or something in between."
          />
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {SERVICE_LIST.map((s) => (
              <li key={s.slug}>
                <a
                  href={s.path}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-5 py-4 font-bold text-primary transition-colors hover:border-link/50"
                >
                  {s.title}
                  <ArrowRight className="size-4 shrink-0 text-link" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta />
    </SiteLayout>
  );
}
