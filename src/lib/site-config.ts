// ───────────────────────────────────────────────────────────────────────────
// Derived business values used across the site. The source of truth is
// src/config/site.config.json — edit that file, not this one.
// ───────────────────────────────────────────────────────────────────────────
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import { SEASON } from "./season";

const { business, seo, content } = siteConfig;

export const BUSINESS_NAME = business.name;
export const BUSINESS_SHORT_NAME = business.shortName || business.name;
export const BUSINESS_PHONE = business.phone;
export const BUSINESS_EMAIL = business.email;
export const BUSINESS_OWNER = business.owner;
export const SERVICE_AREAS = business.serviceAreas;
export const BUSINESS_HOURS = business.hours;
// Search engines are only invited in once a production domain is configured.
export const IS_INDEXABLE = seo.siteUrl.trim().length > 0;

// Phone normalized for tel: links — derived from the display value so one
// edit updates every call button. Assumes a US number.
const digits = BUSINESS_PHONE.replace(/\D/g, "");
export const BUSINESS_PHONE_TEL = `tel:+${digits.length === 10 ? "1" : ""}${digits}`;

const { city, state } = business.address;
export const LOCATION_LABEL = [city, state].filter(Boolean).join(", ");

export const SITE_URL = seo.siteUrl.replace(/\/+$/, "");
export const LOGO = siteConfig.branding.logo;

// Config content merged over universal defaults, field by field. Empty or
// missing config fields keep the default.
function withDefaults<T extends Record<string, string>>(
  defaults: T,
  overrides: { [K in keyof T]?: string | undefined },
): { [K in keyof T]: string } {
  const out: Record<string, string> = { ...defaults };
  for (const [k, v] of Object.entries(overrides)) if (v) out[k] = v;
  return out as { [K in keyof T]: string };
}

export const COPY = {
  hero: (() => {
    const hero = withDefaults(DEFAULT_CONTENT.hero, content.hero);
    // The seasonal sentence only extends the default description; a custom
    // subheadline in site.config.json is used exactly as written.
    return content.hero.subheadline
      ? hero
      : { ...hero, subheadline: hero.subheadline + SEASON.heroSuffix };
  })(),
  about: withDefaults(DEFAULT_CONTENT.about, content.about),
  faqs: content.faqs && content.faqs.length > 0 ? content.faqs : DEFAULT_CONTENT.faqs,
  footerBlurb: content.footerBlurb || DEFAULT_CONTENT.footerBlurb,
  finalCta: (() => {
    const cta = withDefaults(DEFAULT_CONTENT.finalCta, content.finalCta);
    return content.finalCta.body ? cta : { ...cta, body: cta.body + SEASON.heroSuffix };
  })(),
};
