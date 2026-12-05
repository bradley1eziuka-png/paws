import { ArrowRight, Check, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { isServiceEnabled, SERVICES, type ServiceConfig } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";
import { PageHero } from "./page-hero";
import { SeasonNotice } from "./season-notice";
import { QuoteCta } from "./quote-cta";
import { PricingSection } from "./pricing-section";
import { PromoCallout, PromoSection } from "./promo-section";
import { SpringSections } from "./spring-sections";
import { WeeklyDogPricing } from "./weekly-dog-pricing";
import { QuoteSection } from "./quote-section";

// Generates a complete service page from a single ServiceConfig so all five
// service pages share one cohesive layout, voice, and visual system.
// Primary + secondary CTA pair. Same-day service leads with the phone number
// because availability can only be confirmed by calling.
function CtaPair({ service, source }: { service: ServiceConfig; source: string }) {
  const call = service.primaryCta === "call";
  const quoteBtn = (variant: "lime" | "outlineLight") => (
    <QuoteCta source={source} service={service.formOption} variant={variant} size="lg">
      {call ? "Get My Free Estimate" : service.ctaLabel}
      <ArrowRight className="size-4" />
    </QuoteCta>
  );
  const callBtn = (variant: "lime" | "outlineLight") => (
    <a
      href={BUSINESS_PHONE_TEL}
      data-cta-source={`${source}-call`}
      className={ctaButton({ variant, size: "lg" })}
    >
      <Phone className="size-4" />
      {call ? service.ctaLabel : `Call ${BUSINESS_PHONE}`}
    </a>
  );
  return (
    <>
      <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
        {call ? callBtn("lime") : quoteBtn("lime")}
        {call ? quoteBtn("outlineLight") : callBtn("outlineLight")}
      </div>
      {call && (
        <p className="mt-4 text-balance text-sm font-semibold text-white/85">
          {BUSINESS_PHONE} &middot; In season: Monday &ndash; Sunday, 8 AM &ndash; 4 PM
        </p>
      )}
    </>
  );
}

export function ServicePage({
  service,
  withForm = false,
}: {
  service: ServiceConfig;
  /** Embed the estimate form at the bottom (spring page); wrap the page in SiteLayout formOnPage. */
  withForm?: boolean;
}) {
  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <PageHero
        eyebrow={service.eyebrow}
        title={service.h1}
        description={service.shortDescription}
        image={service.heroImage}
        alt={service.heroAlt}
      >
        <CtaPair service={service} source="service-hero" />
        <SeasonNotice />
      </PageHero>

      {/* ── Explanation ──────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow="The Service" title={service.explanation.title} />
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {service.explanation.body.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {service.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-[0.95rem] font-bold text-primary"
                >
                  <Check className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              {service.primaryCta === "call" ? (
                <a
                  href={BUSINESS_PHONE_TEL}
                  className={ctaButton({ variant: "solid", size: "md" })}
                >
                  <Phone className="size-4" />
                  Call {BUSINESS_PHONE}
                </a>
              ) : (
                <QuoteCta
                  source="service-body"
                  service={service.formOption}
                  variant="solid"
                  size="md"
                >
                  {service.ctaLabel}
                  <ArrowRight className="size-4" />
                </QuoteCta>
              )}
            </div>
          </div>
          {(() => {
            const feature = service.gallery[0];
            return (
              <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(16,57,31,0.45)]">
                <img
                  src={feature!.src}
                  alt={feature!.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            );
          })()}
        </div>
      </section>

      {/* ── Service-specific detail ──────────────────────────────────── */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow={service.detail.eyebrow}
            title={service.detail.title}
            description={service.detail.intro}
          />
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.detail.items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)]"
              >
                <h3 className="font-display text-lg font-extrabold tracking-tight text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
          {service.alsoSee.length > 0 && (
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Also see our{" "}
              {service.alsoSee.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && " and "}
                  <a href={l.href} className="font-bold text-link underline underline-offset-4">
                    {l.label}
                  </a>
                </span>
              ))}
              .
            </p>
          )}
        </div>
      </section>

      {/* ── Page-specific sections (pricing, offer, spring pricing) ─── */}
      {service.key === "recurring" && (
        <>
          <PricingSection source="recurring-pricing" offerHref="#offer" />
          <PromoSection source="recurring-promo" />
        </>
      )}
      {service.key === "multiDog" && (
        <section className="section-pad bg-background">
          <div className="mx-auto max-w-4xl px-6">
            <WeeklyDogPricing />
            <div className="mt-10">
              <PromoCallout source="multidog-promo" />
            </div>
          </div>
        </section>
      )}
      {service.key === "spring" && <SpringSections />}

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      {service.benefits.length > 0 && (
        <section className="section-pad bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              eyebrow="Why It Works"
              title={`Why Choose ${service.title}`}
              description="What this service means for you and your yard."
            />
            <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-[0_2px_20px_-14px_rgba(0,0,0,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-link/40 hover:shadow-[0_20px_45px_-22px_rgba(16,57,31,0.3)]"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-accent shadow-sm">
                    <Check className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-primary">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Process ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="How It Works"
            title="How It Works"
            description="Three straightforward steps from first message to a cleaner yard."
          />
          <div className="relative mt-16">
            <div
              className="absolute left-0 right-0 top-7 hidden h-px bg-border lg:block"
              aria-hidden
            />
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-8">
              {service.process.map((step) => (
                <div
                  key={step.number}
                  className="relative flex flex-col items-center text-center sm:items-start sm:text-left"
                >
                  <span className="flex size-14 items-center justify-center rounded-full border-2 border-primary bg-accent font-display text-xl font-black text-primary shadow-sm">
                    {step.number}
                  </span>
                  <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Related services (internal links) ────────────────────────── */}
      <section className="section-pad bg-background">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="More Services"
            title="Other Ways We Can Help"
            description="Explore the rest of our pet waste removal services."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-3 lg:gap-8">
            {service.related.map((key) => {
              const rel = SERVICES[key];
              if (!isServiceEnabled(key)) return null;
              return (
                <a
                  key={rel.slug}
                  href={rel.path}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_20px_-14px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-22px_rgba(16,57,31,0.3)]"
                >
                  <img
                    src={rel.heroImage}
                    alt={rel.heroAlt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-display text-lg font-extrabold tracking-tight text-primary">
                      {rel.title}
                    </span>
                    <span className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {rel.shortDescription}
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-link">
                      Learn More <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Also see our{" "}
            <a href="/service-areas" className="font-bold text-link underline underline-offset-4">
              service areas
            </a>{" "}
            across Macomb County and surrounding communities.
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Questions & Answers"
            title={`${service.title} FAQ`}
            description="Straightforward answers about this service."
          />
          <Accordion type="single" collapsible className="mt-12 space-y-4">
            {service.faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`item-${i}`}
                className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
              >
                <AccordionTrigger className="py-5 text-left font-display text-base font-extrabold tracking-tight text-primary hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent
                  forceMount
                  className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground"
                >
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* ── Final CTA ────────────────────────────────────────────────── */}
      <section id="quote-cta" className="relative isolate scroll-mt-24 overflow-hidden bg-primary">
        <div className="absolute inset-0 -z-10">
          <img
            src={(service.gallery[1] ?? service.gallery[0])!.src}
            alt=""
            aria-hidden
            loading="lazy"
            className="h-full w-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
        </div>
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28">
          <h2 className="font-display text-balance text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {COPY.finalCta.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            {COPY.finalCta.body}
          </p>
          <CtaPair service={service} source="service-final" />
        </div>
      </section>

      {withForm && <QuoteSection />}
    </>
  );
}
