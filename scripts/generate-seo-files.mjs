// Runs before `npm run build`. Writes public/robots.txt and public/sitemap.xml
// from src/config/site.config.json.
//
//  • seo.siteUrl EMPTY  (preview): robots.txt disallows all crawlers, no
//    sitemap is written (any stale one is removed), and the app emits
//    <meta name="robots" content="noindex, nofollow">.
//  • seo.siteUrl SET    (production): robots.txt allows crawling and points to
//    the sitemap; sitemap.xml lists the homepage, service-areas hub, every
//    enabled service page, the spring cleanup page and the city pages; canonical / og:url / absolute URLs switch on.
import { readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const siteUrl = (config.seo?.siteUrl ?? "").trim().replace(/\/+$/, "");
const robotsPath = join(root, "public/robots.txt");
const sitemapPath = join(root, "public/sitemap.xml");

// Vercel preview deployments must never compete with the production domain.
// VERCEL_ENV is "production" | "preview" | "development" on Vercel builds and
// undefined locally (local builds get the production robots.txt).
const isPreviewDeploy = process.env.VERCEL_ENV === "preview";

if (isPreviewDeploy) {
  writeFileSync(
    robotsPath,
    "# Vercel preview deployment: not indexable. The production site is " +
      (siteUrl || "unset") +
      "\nUser-agent: *\nDisallow: /\n",
  );
  if (existsSync(sitemapPath)) rmSync(sitemapPath);
  console.log("[seo] VERCEL_ENV=preview — robots.txt set to Disallow: /, no sitemap.xml.");
  process.exit(0);
}

if (!siteUrl) {
  writeFileSync(
    robotsPath,
    "# Preview build: no production domain is configured, so indexing is disabled.\n# To enable, set seo.siteUrl in src/config/site.config.json and rebuild.\nUser-agent: *\nDisallow: /\n",
  );
  if (existsSync(sitemapPath)) rmSync(sitemapPath);
  console.log("[seo] seo.siteUrl is empty — robots.txt set to Disallow: /, no sitemap.xml.");
  process.exit(0);
}

if (!/^https:\/\/[a-z0-9.-]+(:\d+)?$/i.test(siteUrl)) {
  console.error(`[seo] seo.siteUrl must look like https://example.com (got "${siteUrl}")`);
  process.exit(1);
}

const SERVICE_PATHS = {
  recurring: "recurring-pet-waste-removal",
  oneTime: "one-time-yard-cleanup",
  sameDay: "same-day-poop-removal",
  fullProperty: "full-property-cleanup",
  multiDog: "multi-dog-cleanup",
};
// Pages that are always published (not controlled by services.enabled).
const SPRING_PATH = "/services/spring-dog-poop-cleanup";
const CITY_PATHS = ["warren", "roseville", "fraser", "eastpointe", "harper-woods"].map(
  (c) => `/service-areas/${c}`,
);
const paths = [
  "/",
  "/service-areas",
  ...config.services.enabled.map((k) => `/services/${SERVICE_PATHS[k]}`),
  SPRING_PATH,
  ...CITY_PATHS,
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(sitemapPath, xml);
writeFileSync(robotsPath, `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log(`[seo] wrote sitemap.xml (${paths.length} URLs) and open robots.txt for ${siteUrl}`);
