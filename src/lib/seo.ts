// SEO helpers: per-page head tags (title, description, canonical, Open Graph,
// Twitter) and LocalBusiness / Service structured data, all driven by
// site.config.json.
//
// While seo.siteUrl is empty (no production domain yet) the site emits NO
// canonical, og:url, absolute URLs or sitemap, and tells crawlers not to index
// it. Setting seo.siteUrl switches all of that on — see README → Launch.
import { DEFAULT_CONTENT } from "@/config/defaults";
import { siteConfig } from "@/config";
import {
  BUSINESS_EMAIL,
  BUSINESS_NAME,
  BUSINESS_OWNER,
  BUSINESS_PHONE,
  SERVICE_AREAS,
  SITE_URL,
} from "./site-config";
import { IMAGES } from "./site-images";
import { SEASON } from "./season";
import type { CityPageData } from "./cities";
import type { ServiceConfig } from "./services-data";

const { business, seo } = siteConfig;

function absolute(pathOrUrl: string) {
  if (!pathOrUrl) return "";
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return SITE_URL ? `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}` : pathOrUrl;
}

export const HOME_TITLE = seo.title || DEFAULT_CONTENT.seo.title;
export const HOME_DESCRIPTION = seo.description || DEFAULT_CONTENT.seo.description;

export function pageHead({
  title,
  description,
  path,
  image,
  jsonLd,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  jsonLd?: string[];
}) {
  const ogImage = absolute(seo.ogImage || image || IMAGES.hero);
  const url = SITE_URL ? `${SITE_URL}${path}` : "";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: ogImage },
      { property: "og:image:alt", content: `${BUSINESS_NAME} pet waste removal logo` },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: BUSINESS_NAME },
      { property: "og:locale", content: seo.locale },
      ...(url ? [{ property: "og:url", content: url }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: ogImage },
    ],
    links: url ? [{ rel: "canonical", href: url }] : [],
    scripts: (jsonLd ?? [])
      .filter(Boolean)
      .map((children) => ({ type: "application/ld+json", children })),
  };
}

const BUSINESS_ID = SITE_URL ? `${SITE_URL}/#business` : undefined;

// schema.org LocalBusiness for a service-area business. Only facts supplied by
// the client are emitted. The street address is omitted unless
// business.showAddress is true (no customer-facing storefront).
export function localBusinessJsonLd() {
  const a = business.address;
  const sameAs = Object.values(business.social).filter(Boolean);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    ...(BUSINESS_ID && { "@id": BUSINESS_ID }),
    name: BUSINESS_NAME,
    description: HOME_DESCRIPTION,
    telephone: BUSINESS_PHONE,
    image: absolute(seo.ogImage || IMAGES.hero),
    ...(SITE_URL && { url: `${SITE_URL}/` }),
    ...(BUSINESS_EMAIL && { email: BUSINESS_EMAIL }),
    address: {
      "@type": "PostalAddress",
      ...(business.showAddress && a.street && { streetAddress: a.street }),
      ...(a.city && { addressLocality: a.city }),
      ...(a.state && { addressRegion: a.state }),
      ...(business.showAddress && a.zip && { postalCode: a.zip }),
      addressCountry: "US",
    },
    ...(BUSINESS_OWNER && { founder: { "@type": "Person", name: BUSINESS_OWNER } }),
    ...(SERVICE_AREAS.length > 0 && {
      areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    }),
    // Hours describe the service season. While the business is closed for
    // winter they are omitted so structured data never implies it is open now,
    // and no reopening date is invented. Re-appears when season.offseason is false.
    ...(!SEASON.offseason && {
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "08:00",
          closes: "16:00",
        },
      ],
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };
  return JSON.stringify(data);
}

export function serviceJsonLd(service: ServiceConfig) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.shortDescription,
    provider: BUSINESS_ID
      ? { "@type": "LocalBusiness", "@id": BUSINESS_ID, name: BUSINESS_NAME }
      : { "@type": "LocalBusiness", name: BUSINESS_NAME, telephone: BUSINESS_PHONE },
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    ...(SITE_URL && { url: `${SITE_URL}${service.path}` }),
  });
}

// Service for a city page. Same business entity as the rest of the site (no
// per-city LocalBusiness, no physical office implied); areaServed is the city.
export function cityServiceJsonLd(city: CityPageData) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Dog Poop Removal in ${city.name}, MI`,
    serviceType: "Pet waste removal",
    description: city.metaDescription,
    provider: BUSINESS_ID
      ? { "@type": "LocalBusiness", "@id": BUSINESS_ID, name: BUSINESS_NAME }
      : { "@type": "LocalBusiness", name: BUSINESS_NAME, telephone: BUSINESS_PHONE },
    areaServed: {
      "@type": "City",
      name: `${city.name}, MI`,
      containedInPlace: { "@type": "AdministrativeArea", name: `${city.county}, MI` },
    },
    ...(SITE_URL && { url: `${SITE_URL}${city.path}` }),
  });
}

// WebSite entity (name + canonical URL). Only emitted once a domain is set.
export function websiteJsonLd() {
  if (!SITE_URL) return "";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: BUSINESS_NAME,
    url: `${SITE_URL}/`,
    publisher: { "@id": BUSINESS_ID },
  });
}

// BreadcrumbList for inner pages: Home > (Services >) Page.
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  if (!SITE_URL) return "";
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${SITE_URL}${t.path}`,
    })),
  });
}

export function faqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}
