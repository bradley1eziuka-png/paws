import {
  ArrowRight,
  BadgePercent,
  CalendarX2,
  ClipboardCheck,
  Clock,
  FileX2,
  MapPin,
  Phone,
  Repeat,
} from "lucide-react";

import { BUSINESS_HOURS, BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { IMAGES } from "@/lib/site-images";
import { IMAGE_ALTS } from "@/lib/services-data";
import { money, PRICING } from "@/lib/pricing";
import { SEASON } from "@/lib/season";
import { ctaButton } from "./buttons";
import { QuoteCta } from "./quote-cta";

const TRUST = [
  { icon: ClipboardCheck, label: "Free Estimates" },
  { icon: FileX2, label: "No Contracts" },
  { icon: CalendarX2, label: "Cancel Anytime" },
];

// Full-bleed photo hero: eyebrow, H1, description, CTAs and trust indicators on
// the left, a compact "at a glance" card on the right. The estimate form lives
// in its own section (#quote) so the hero stays within one viewport on desktop.
export function Hero() {
  const hours = BUSINESS_HOURS[0];
  return (
    <section
      id="top"
      className="relative isolate flex items-center overflow-hidden lg:min-h-[min(100svh,880px)]"
    >
      <div className="absolute inset-0 -z-10">
        <img
          src={IMAGES.hero}
          alt={IMAGE_ALTS.hero}
          width={1800}
          height={1350}
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/45 via-primary/10 to-primary/30" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/90 via-primary/50 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 pb-14 pt-36 sm:pb-16 sm:pt-40 lg:pb-16 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs sm:tracking-[0.16em]">
              <span className="size-1.5 shrink-0 rounded-full bg-accent" />
              {COPY.hero.eyebrow}
            </p>

            <h1 className="font-display text-balance text-[1.9rem] font-black leading-[1.1] tracking-tight text-white min-[360px]:text-4xl min-[360px]:leading-[1.07] sm:text-5xl lg:text-[3.5rem]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              {COPY.hero.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <QuoteCta source="hero-primary" variant="lime" size="lg">
                Get My Free Estimate
                <ArrowRight className="size-4" />
              </QuoteCta>
              <a
                href={BUSINESS_PHONE_TEL}
                data-cta-source="hero-call"
                className={ctaButton({ variant: "outlineLight", size: "lg" })}
              >
                <Phone className="size-4" />
                Call {BUSINESS_PHONE}
              </a>
            </div>

            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 sm:gap-x-6">
              {TRUST.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-bold text-white/95">
                  <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <aside
            aria-label="Service details"
            className="hidden rounded-3xl border border-white/20 bg-white/95 p-6 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] lg:block"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-link">
              At a Glance
            </p>
            <ul className="mt-4 space-y-4 text-sm text-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                <span>
                  <strong className="block text-primary">Serving</strong>
                  Clinton Township, Macomb County &amp; surrounding communities
                </span>
              </li>
              <li className="flex gap-3">
                <Repeat className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                <span>
                  <strong className="block text-primary">Straightforward Pricing</strong>
                  Weekly from {money(PRICING.weeklyOneDogMonthly)}/month · Biweekly from{" "}
                  {money(PRICING.biweeklyPerVisit)}/visit
                </span>
              </li>
              <li className="flex gap-3">
                <BadgePercent className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                <span>
                  <strong className="block text-primary">New Customer Special</strong>
                  <a href="#offer" className="underline underline-offset-4 hover:text-link">
                    50% off one month of weekly pickup
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-link" aria-hidden />
                <span>
                  {SEASON.offseason ? (
                    <>
                      <strong className="block text-primary">{SEASON.glanceTitle}</strong>
                      {SEASON.glanceNote}
                    </>
                  ) : (
                    hours && (
                      <>
                        <strong className="block text-primary">Open 7 Days a Week</strong>
                        {hours.days}, {hours.hours}
                      </>
                    )
                  )}
                </span>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
