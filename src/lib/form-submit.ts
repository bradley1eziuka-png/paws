// ───────────────────────────────────────────────────────────────────────────
// Quote form delivery: POSTs to the Paws & Pickup Formspree endpoint
// (site.config.json → form.formspreeId). A Formspree ID is a public endpoint by
// design, so no secrets live here. Success is reported ONLY when Formspree
// answers 2xx — never simulated.
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";
import { SEASON } from "./season";
import { SPRING_OPTION } from "./services-data";

export type QuoteValues = {
  name: string;
  phone: string;
  email: string;
  location: string;
  dogs: string;
  service: string;
  details: string;
  /** Optional qualifier: "Yes" | "No" | "Not sure" | "" (not answered). */
  winterWaste: string;
};

export type SubmitResult = { status: "success" } | { status: "error" };

const { formspreeId } = siteConfig.form;
const FORMSPREE_URL = /^[A-Za-z0-9_-]+$/.test(formspreeId)
  ? `https://formspree.io/f/${formspreeId}`
  : "";

export const FORM_SUBJECT = "New Website Inquiry — Paws & Pickup";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

// Campaign parameters already in the URL, if any. Nothing else is read: no
// cookies, no fingerprinting, no personal data goes to analytics.
function utmParams() {
  if (typeof window === "undefined") return {};
  const q = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const k of UTM_KEYS) {
    const v = q.get(k)?.trim().slice(0, 100);
    if (v) out[k] = v;
  }
  return out;
}

export async function submitQuote(values: QuoteValues, honeypot: string): Promise<SubmitResult> {
  if (honeypot) return { status: "error" }; // bot filled the hidden field
  if (!FORMSPREE_URL) return { status: "error" };

  try {
    const res = await fetch(FORMSPREE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        _subject: FORM_SUBJECT,
        full_name: values.name.trim(),
        phone: values.phone.trim(),
        // Email is optional; omit the key entirely when blank.
        ...(values.email.trim() && { email: values.email.trim() }),
        city_or_zip: values.location.trim(),
        number_of_dogs: values.dogs,
        desired_service: values.service,
        ...(values.winterWaste && { accumulated_winter_waste: values.winterWaste }),
        additional_details: values.details.trim(),
        // Lead attribution (non-sensitive).
        landing_page_path: typeof window !== "undefined" ? window.location.pathname : "",
        page_url: typeof window !== "undefined" ? window.location.href : "",
        // Every inquiry sent while closed for winter is an advance-booking inquiry.
        advance_booking_interest:
          SEASON.advanceBooking || values.service === SPRING_OPTION ? "Yes" : "No",
        ...utmParams(),
      }),
    });
    return res.ok ? { status: "success" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
