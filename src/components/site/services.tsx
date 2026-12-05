import { ArrowRight } from "lucide-react";

import { SERVICE_LIST, SPRING_PATH } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";

// Homepage services overview — the five service categories, each linking to
// its dedicated page. The first card spans two columns on large screens so the
// 5-up grid stays balanced.
export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What We Do"
          title="Professional Pooper Scooper Services for Every Household"
          description="Whether you need weekly dog poop pickup or a one-time cleanup after months of buildup, Paws & Pickup makes it easier to enjoy your outdoor space. Free estimates and no contracts."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
          {SERVICE_LIST.map((service, i) => (
            <article
              key={service.slug}
              className={
                "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(16,57,31,0.35)] " +
                (i < 3 ? "lg:col-span-2" : "lg:col-span-3")
              }
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={service.heroImage}
                  alt={service.heroAlt}
                  loading="lazy"
                  width={1400}
                  height={933}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                {service.key === "recurring" && (
                  <p className="mb-3 inline-flex w-fit rounded-full bg-accent px-3 py-1 text-[0.68rem] font-extrabold uppercase tracking-[0.14em] text-primary">
                    Recurring Service
                  </p>
                )}
                <h3 className="font-display text-xl font-extrabold tracking-tight text-primary">
                  <a href={service.path} className="hover:text-link">
                    {service.title}
                  </a>
                </h3>
                <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {service.shortDescription}
                </p>
                <a
                  href={service.path}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-link transition-all hover:gap-2.5"
                >
                  Learn More
                  <ArrowRight className="size-4" />
                  <span className="sr-only"> about {service.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-center text-base text-muted-foreground">
          Dealing with a winter's worth of buildup? See our{" "}
          <a href={SPRING_PATH} className="font-bold text-link underline underline-offset-4">
            spring dog poop cleanup
          </a>{" "}
          service for after-winter yard cleanups.
        </p>
      </div>
    </section>
  );
}
