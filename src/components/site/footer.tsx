import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config";
import {
  BUSINESS_EMAIL,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_PHONE,
  BUSINESS_PHONE_TEL,
  COPY,
  LOCATION_LABEL,
} from "@/lib/site-config";
import { SERVICE_LIST, SPRING_PATH } from "@/lib/services-data";
import { CITY_PAGES } from "@/lib/cities";
import { SEASON } from "@/lib/season";
import { useQuoteTarget } from "./quote-cta";
import { Logo } from "./logo";

const EXPLORE_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "About Us", href: "/#about" },
  { label: "Pricing", href: "/#pricing" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "FAQ", href: "/#faq" },
];

const SOCIAL_LABELS: Record<string, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  google: "Google",
  yelp: "Yelp",
  nextdoor: "Nextdoor",
  youtube: "YouTube",
};

// Each line renders only if the client provided it. The street address is
// shown only when business.showAddress is true (service-area business).
function ContactDetails() {
  const { address, showAddress, social } = siteConfig.business;
  const streetLine = showAddress
    ? [address.street, address.city, `${address.state} ${address.zip}`.trim()]
        .filter(Boolean)
        .join(", ")
    : "";
  const socials = Object.entries(social).filter(([, url]) => url);
  return (
    <ul className="mt-6 space-y-3 text-sm text-white/80">
      {BUSINESS_EMAIL && (
        <li>
          <a
            href={`mailto:${BUSINESS_EMAIL}`}
            className="flex items-center gap-2.5 transition-colors hover:text-accent"
          >
            <Mail className="size-4 shrink-0 text-accent" aria-hidden />
            {BUSINESS_EMAIL}
          </a>
        </li>
      )}
      {(streetLine || LOCATION_LABEL) && (
        <li className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          {streetLine || `Based in ${LOCATION_LABEL}`}
        </li>
      )}
      {BUSINESS_HOURS.map((row) => (
        <li key={row.days} className="flex items-start gap-2.5">
          <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
          <span>
            {SEASON.offseason ? "Service season: " : ""}
            {row.days}: {row.hours}
            {SEASON.availability && (
              <span className="mt-1 block font-bold text-white">
                {SEASON.offseason ? "Closed for winter. " : ""}
                {SEASON.availability}
              </span>
            )}
          </span>
        </li>
      ))}
      {socials.length > 0 && (
        <li className="flex flex-wrap gap-x-4 gap-y-1">
          {socials.map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-white transition-colors hover:text-accent"
            >
              {SOCIAL_LABELS[key] ?? key}
            </a>
          ))}
        </li>
      )}
    </ul>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const quoteTarget = useQuoteTarget();

  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="inline-block rounded-2xl bg-secondary p-2.5 shadow-md">
              <Logo className="h-20" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              {COPY.footerBlurb}
            </p>
            <a
              href={BUSINESS_PHONE_TEL}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-accent/70 hover:bg-white/10"
            >
              <Phone className="size-4 text-accent" aria-hidden />
              {BUSINESS_PHONE}
            </a>
            <ContactDetails />
          </div>

          <nav aria-label="Explore">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white/60">
              Explore
            </h2>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/85 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={quoteTarget}
                  className="text-sm text-white/85 transition-colors hover:text-accent"
                >
                  Get My Free Estimate
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white/60">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICE_LIST.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.path}
                    className="text-sm text-white/85 transition-colors hover:text-accent"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={SPRING_PATH}
                  className="text-sm text-white/85 transition-colors hover:text-accent"
                >
                  Spring Dog Poop Cleanup
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Service areas">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white/60">
              Service Areas
            </h2>
            <ul className="mt-5 space-y-3">
              {CITY_PAGES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.path}
                    className="text-sm text-white/85 transition-colors hover:text-accent"
                  >
                    {city.name}, MI
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/service-areas"
                  className="text-sm font-bold text-white transition-colors hover:text-accent"
                >
                  All Service Areas
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-center text-xs text-white/70 sm:text-left">
            © {year} {BUSINESS_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-white/70">
            Pet Waste Removal · Clinton Township, MI · Serving Macomb County
          </p>
          <a
            href="https://getarclo.com"
            target="_blank"
            rel="noopener"
            className="text-xs text-white/70 transition-colors hover:text-accent"
          >
            Website by Arclo
          </a>
        </div>
      </div>
    </footer>
  );
}
