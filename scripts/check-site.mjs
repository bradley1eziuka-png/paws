// `npm run check` — pre-launch checklist.
// Flags launch blockers still open in site.config.json and scans the source
// for leftovers from the original (painting) template or unsupported claims.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(root, "src/config/site.config.json"), "utf8"));
const problems = [];
const notes = [];

if (!/^[A-Za-z0-9_-]+$/.test(cfg.form.formspreeId || ""))
  problems.push("form.formspreeId is missing or invalid — quote requests would not be delivered");
if (!cfg.seo.siteUrl)
  notes.push(
    "seo.siteUrl is empty — site is noindex, no canonicals/sitemap (set after buying the domain)",
  );
for (const [k, v] of Object.entries(cfg.business.social))
  if (v && !/^https:\/\//i.test(v))
    problems.push(`business.social.${k} is not a full https:// URL`);

// Text that must never appear in the shipped source.
const FORBIDDEN = [
  /paint/i,
  /satisfaction guarantee|money.back/i,
  /\bBBB\b/,
  // Claims the owner has NOT confirmed (insurance, sanitation, old pricing…).
  /\b(?:fully |licensed,? )?(?:insured|bonded)\b/i,
  /\bsteriliz|\bsanitiz|\bdisinfect/i,
  /\$89\b/,
  /\bno (?:additional|hidden|extra) fees\b/i,
  /\byear-round\b/i,
  /\bfive.star|\b5.star/i,
  /\bguaranteed (?:results|ranking)/i,
  // Numeric Google rating or review-count claims (e.g. "4.9 rating", "10 reviews").
  // They go stale and must be independently verified, so none are published.
  /\b[0-5]\.\d\s*(?:\/\s*5|stars?\b|rating)|\b(?:rated|rating(?: of)?)\s*[0-5](?:\.\d)?\b|\b\d+\+?\s+(?:google\s+|customer\s+|verified\s+)?reviews\b/i,
  /formspree\.io\/f\/[A-Za-z0-9]+/,
  /leadconnectorhq\.com/i,
];
function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    if (
      ["node_modules", "dist", ".output", ".vercel", ".tanstack", ".nitro", "scripts"].includes(f)
    )
      continue;
    const p = join(dir, f);
    statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
}
// Star-rating wording is allowed only where genuine, owner-supplied Google
// reviews are rendered (the stars' accessible label); anywhere else it would be
// an unverified rating claim.
// A numeric Google rating ("5.0 on Google") may only be built from
// GOOGLE_RATING in src/lib/reviews.ts, never typed into components or copy.
const GOOGLE_RATING_CLAIM = /\b[0-5]\.\d\s+(?:out of 5\s+)?on google\b/i;
const GOOGLE_RATING_ALLOWED = new Set(["src/lib/reviews.ts"]);
const STAR_RATING = /\bfive.star|\b5.star/i;
const STAR_RATING_ALLOWED = new Set([
  "src/components/site/review-carousel.tsx",
  "src/lib/reviews.ts",
]);
for (const file of [...walk(join(root, "src")), ...walk(join(root, "public"))]) {
  if (/\.(png|jpe?g|webp|ico|gen\.ts)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  if (GOOGLE_RATING_CLAIM.test(text) && !GOOGLE_RATING_ALLOWED.has(relative(root, file)))
    problems.push(`${relative(root, file)} hard-codes a Google rating; use GOOGLE_RATING`);
  for (const re of FORBIDDEN) {
    if (re.source === STAR_RATING.source && STAR_RATING_ALLOWED.has(relative(root, file))) continue;
    const m = text.match(re);
    if (m) problems.push(`${relative(root, file)} matches ${re} ("${m[0]}")`);
  }
}

const reviewsSrc = readFileSync(join(root, "src/lib/reviews.ts"), "utf8");
const verified = reviewsSrc.match(
  /GOOGLE_RATING[^=]*=\s*\{[^}]*verifiedOn:\s*"(\d{4}-\d{2}-\d{2})"/,
);
// Rating/count sanity: the count must cover at least the written reviews, must not
// be the unmerged duplicate-profile total, and the written reviews must be unique.
const countMatch = reviewsSrc.match(/GOOGLE_RATING[^=]*=\s*\{[^}]*count:\s*(\d+)/);
const writtenReviews = [...reviewsSrc.matchAll(/^\s{4}name:\s*"([^"]+)"/gm)].map((m) => m[1]);
if (new Set(writtenReviews).size !== writtenReviews.length)
  problems.push("src/lib/reviews.ts has duplicate reviewer names");
if (countMatch && Number(countMatch[1]) < writtenReviews.length)
  problems.push(
    `GOOGLE_RATING.count (${countMatch[1]}) is lower than the ${writtenReviews.length} written reviews`,
  );
if (countMatch && Number(countMatch[1]) >= 26)
  problems.push(
    "GOOGLE_RATING.count is 26 or more: only raise it after the duplicate profiles are merged and the total is verified",
  );
{
  // Real schema usage looks like `"@type": "AggregateRating"` (quoted); comments don't.
  const schemaUse =
    /["']@type["']\s*:\s*["'](?:AggregateRating|Review)["']|["']aggregateRating["']\s*:/;
  for (const f of walk(join(root, "src")).filter((f) => /\.(tsx?|json)$/.test(f)))
    if (schemaUse.test(readFileSync(f, "utf8")))
      problems.push(
        `${relative(root, f)}: Review / AggregateRating structured data is not allowed`,
      );
}

if (verified) {
  const days = (Date.now() - Date.parse(verified[1])) / 86_400_000;
  if (days > 90)
    notes.push(
      `Google rating in the hero was last verified ${verified[1]}; re-check it (src/lib/reviews.ts)`,
    );
}

for (const n of notes) console.log(`  note: ${n}`);
if (problems.length) {
  console.log("");
  for (const p of problems) console.log(`  FIX:  ${p}`);
  console.log(`\n${problems.length} issue(s) to fix.`);
  process.exit(1);
}
console.log("\nOK — no blocking issues.");
