import {
  ArrowRight,
  BadgePercent,
  ChevronRight,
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
import { GoogleReviewsBadge } from "./reviews-badge";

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

      <div className="mx-auto w-full max-w-7xl px-6 pb-8 pt-32 sm:pb-16 sm:pt-40 lg:pb-10 lg:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:mb-5">
              <GoogleReviewsBadge source="hero-reviews" />
              <p className="inline-flex items-center gap-2 text-[0.7rem] font-extrabold uppercase max-[339px]:hidden tracking-[0.14em] text-white/95 sm:text-xs sm:tracking-[0.16em]">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                {COPY.hero.eyebrow}
              </p>
            </div>

            <h1 className="font-display text-balance text-[1.9rem] font-black leading-[1.1] tracking-tight text-white min-[360px]:text-4xl min-[360px]:leading-[1.07] sm:text-5xl lg:text-[3.5rem]">
              {COPY.hero.headline}
            </h1>

            <p className="mt-4 max-w-xl text-[0.95rem] leading-snug text-white/90 min-[400px]:text-base min-[400px]:leading-relaxed sm:mt-5 sm:text-lg">
              {COPY.hero.subheadline}
            </p>
            {SEASON.heroNote && (
              <p className="mt-1.5 max-w-xl text-[0.95rem] font-bold leading-snug text-accent min-[400px]:text-base sm:mt-2 sm:text-lg">
                {SEASON.heroNote}
              </p>
            )}
            {/* Phones don't show the At a Glance card, so say what the starting price covers. */}
            <p className="mt-1.5 max-w-xl text-[0.8rem] leading-snug text-white/80 min-[400px]:text-sm lg:hidden">
              One dog: {money(PRICING.weeklyOneDogMonthly)}/mo weekly ·{" "}
              {money(PRICING.biweeklyPerVisit)}
              /visit biweekly · {money(PRICING.monthlyPerVisit)}/visit monthly. Extra dogs add{" "}
              {money(PRICING.weeklyAdditionalDogMonthly)}.
            </p>

            <div className="mt-4 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3">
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

            {/* Phones only: the At a Glance card (with the full offer panel) is desktop-only. */}
            <a
              href="#offer"
              data-cta-source="hero-offer-mobile"
              className="mt-4 flex w-fit max-w-full items-center gap-2.5 rounded-xl border border-accent/60 bg-accent/15 py-1.5 pl-3 pr-2.5 text-white backdrop-blur-sm transition-colors hover:bg-accent/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            >
              <BadgePercent className="size-5 shrink-0 text-accent" aria-hidden />
              <span className="leading-tight">
                <strong className="block text-[0.82rem] font-extrabold min-[400px]:text-sm">
                  <span className="text-accent">50% OFF</span> One Month of Weekly Service
                </strong>
                <span className="block text-[0.72rem] text-white/80">
                  New weekly customers · View offer details
                </span>
              </span>
              <ChevronRight className="size-4 shrink-0 text-accent" aria-hidden />
            </a>

            <ul className="mt-4 flex flex-wrap gap-x-3.5 gap-y-1.5 sm:mt-6 sm:gap-x-6 sm:gap-y-2">
              {TRUST.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-1.5 text-[0.8rem] font-bold text-white/95 sm:gap-2 sm:text-sm"
                >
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
            <div className="mt-4 rounded-2xl bg-primary p-5 text-white shadow-md ring-1 ring-accent/40">
              <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.18em] text-accent">
                New Customer Special
              </p>
              <p className="mt-1.5 font-display text-5xl font-black leading-none tracking-tight text-accent">
                50% OFF
              </p>
              <p className="mt-2 text-[0.95rem] font-bold leading-snug">
                One month of weekly dog poop pickup
              </p>
              <p className="mt-1 text-xs text-white/75">For new weekly service customers.</p>
              <a
                href="#offer"
                data-cta-source="hero-offer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-white underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                View offer details
                <ArrowRight className="size-3.5" aria-hidden />
              </a>
            </div>
            <ul className="mt-5 space-y-4 text-sm text-foreground">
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
                  Weekly from {money(PRICING.weeklyOneDogMonthly)}/month
                  <br />
                  Biweekly from {money(PRICING.biweeklyPerVisit)}/visit
                  <br />
                  Monthly from {money(PRICING.monthlyPerVisit)}/visit
                  <span className="mt-1 block text-xs text-muted-foreground">
                    Each additional dog adds {money(PRICING.weeklyAdditionalDogMonthly)} (per month
                    on weekly, per visit on biweekly and monthly).
                  </span>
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
