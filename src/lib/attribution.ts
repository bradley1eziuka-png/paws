// ───────────────────────────────────────────────────────────────────────────
// Session attribution for estimate requests.
//
// Visitors often arrive on one page with campaign parameters (?utm_source=…)
// and then click through to another page before submitting the form. Plain
// links drop the query string, so the first recognised campaign parameters and
// the first landing path are kept in sessionStorage for the tab's session
// (cleared when the tab closes; no cookies, nothing sent anywhere until a form
// is submitted).
//
//  • Only the five standard utm_* keys are kept, trimmed to 100 characters.
//    Anything else in the URL (gclid, email=, …) is ignored.
//  • URLs are never rewritten: no tracking parameters are appended to links,
//    canonical URLs, the sitemap or any SEO metadata.
//  • New utm_* values in a later URL replace the stored ones (last campaign
//    touch wins); the landing path is the first page seen in the session.
// ───────────────────────────────────────────────────────────────────────────
export const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const STORAGE_KEY = "pp_attribution";
const MAX_LEN = 100;

type Stored = { utm: Record<string, string>; landing: string };

const clean = (v: string | null | undefined) =>
  [...(v ?? "")]
    .filter((c) => c.charCodeAt(0) > 31) // drop control characters
    .join("")
    .trim()
    .slice(0, MAX_LEN);

function fromUrl(): Record<string, string> {
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = clean(q.get(k));
    if (v) out[k] = v;
  }
  return out;
}

function read(): Partial<Stored> {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<Stored>) : {};
    const utm: Record<string, string> = {};
    // Re-validate on read: only recognised keys, bounded length.
    for (const k of UTM_KEYS) {
      const v = parsed.utm?.[k];
      if (typeof v === "string" && v) utm[k] = v.slice(0, MAX_LEN);
    }
    return {
      utm,
      ...(typeof parsed.landing === "string" && { landing: parsed.landing.slice(0, 200) }),
    };
  } catch {
    return {};
  }
}

/** Call once per page load (client only). Safe if storage is blocked. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const current = fromUrl();
  const stored = read();
  const next: Stored = {
    utm: Object.keys(current).length ? current : (stored.utm ?? {}),
    landing: stored.landing ?? window.location.pathname,
  };
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable: the URL's own parameters are still used at submit time */
  }
}

/** Attribution to attach to a submission: stored session values + this URL. */
export function getAttribution(): { utm: Record<string, string>; landing: string } {
  if (typeof window === "undefined") return { utm: {}, landing: "" };
  const stored = read();
  return {
    utm: { ...stored.utm, ...fromUrl() },
    landing: stored.landing ?? window.location.pathname,
  };
}
