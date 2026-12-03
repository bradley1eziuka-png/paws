import { ArrowRight, Check, Phone } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { isServiceEnabled, SERVICES, type ServiceConfig } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// Generates a complete service page from a single ServiceConfig so all five
// service pages share one cohesive layout, voice, and visual system.
export function ServicePage({ service }: { service: ServiceConfig }) {
  return (
    <>
      {/* ── Service hero ─────────────────────────────────────────────── */}
      <section id="top" className="relative isolate flex min-h-[60vh] items-center overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={service.heroImage}
            alt={service.heroAlt}
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/75 to-primary/65" />
          <div className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/45 to-primary/30" />
        </div>

        <div className="mx-auto w-full max-w-4xl px-6 pb-20 pt-32 text-center sm:pb-24 sm:pt-36 lg:pt-40">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-accent" />
            {service.eyebrow}
          </p>
          <h1 className="font-display text-balance text-4xl font-black leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {service.title}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
            {service.shortDescription}
          </p>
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
              <a href="/#quote" className={ctaButton({ variant: "solid", size: "md" })}>
                Get a Quote
                <ArrowRight className="size-4" />
              </a>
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

      {/* ── Benefits ─────────────────────────────────────────────────── */}
      <section className="section-pad bg-secondary">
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

      {/* ── Process ──────────────────────────────────────────────────── */}
      <section className="section-pad bg-background">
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
      <section className="section-pad bg-secondary">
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
      <section className="section-pad bg-background">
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
                <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground">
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
            Ready to Take Back Your Yard?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Leave the dirty work to Paws &amp; Pickup. Contact us today to find the right pet waste
            removal service for your home.
          </p>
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
    </>
  );
}
