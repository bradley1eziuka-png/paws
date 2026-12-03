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

if (cfg.form.provider === "demo")
  notes.push(
    "form.provider is 'demo' — quote requests are NOT delivered. Connect an endpoint before launch.",
  );
if (cfg.form.provider === "formspree" && !cfg.form.formspreeId)
  problems.push("form.provider is formspree but formspreeId is empty");
if (cfg.form.provider === "ghl-webhook" && !cfg.form.webhookUrl)
  problems.push("form.provider is ghl-webhook but webhookUrl is empty");
if (cfg.form.provider !== "demo" && cfg.form.showDemoNotice)
  notes.push("form.showDemoNotice should be false once the form is live");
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
  /\bfree estimate/i,
  /satisfaction guarantee|money.back/i,
  /\bBBB\b/,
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
for (const file of [...walk(join(root, "src")), ...walk(join(root, "public"))]) {
  if (/\.(png|jpe?g|webp|ico|gen\.ts)$/i.test(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const re of FORBIDDEN) {
    const m = text.match(re);
    if (m) problems.push(`${relative(root, file)} matches ${re} ("${m[0]}")`);
  }
}

for (const n of notes) console.log(`  note: ${n}`);
if (problems.length) {
  console.log("");
  for (const p of problems) console.log(`  FIX:  ${p}`);
  console.log(`\n${problems.length} issue(s) to fix.`);
  process.exit(1);
}
console.log("\nOK — no blocking issues.");
