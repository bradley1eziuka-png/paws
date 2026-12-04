// ───────────────────────────────────────────────────────────────────────────
// Quote form delivery: POSTs to the Paws & Pickup Formspree endpoint
// (site.config.json → form.formspreeId). A Formspree ID is a public endpoint by
// design, so no secrets live here. Success is reported ONLY when Formspree
// answers 2xx — never simulated.
// ───────────────────────────────────────────────────────────────────────────
import { siteConfig } from "@/config";

export type QuoteValues = {
  name: string;
  phone: string;
  email: string;
  location: string;
  dogs: string;
  service: string;
  details: string;
};

export type SubmitResult = { status: "success" } | { status: "error" };

const { formspreeId } = siteConfig.form;
const FORMSPREE_URL = /^[A-Za-z0-9_-]+$/.test(formspreeId)
  ? `https://formspree.io/f/${formspreeId}`
  : "";

export const FORM_SUBJECT = "New Website Inquiry — Paws & Pickup";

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
        additional_details: values.details.trim(),
        page_url: typeof window !== "undefined" ? window.location.href : "",
      }),
    });
    return res.ok ? { status: "success" } : { status: "error" };
  } catch {
    return { status: "error" };
  }
}
