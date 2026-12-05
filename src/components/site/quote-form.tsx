import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Phone } from "lucide-react";

import { submitQuote, type QuoteValues } from "@/lib/form-submit";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { SEASON } from "@/lib/season";
import { DOG_COUNT_OPTIONS, SERVICE_FORM_OPTIONS, SERVICE_PARAMS } from "@/lib/services-data";
import { ctaButton } from "./buttons";
import { PRESELECT_EVENT } from "./quote-cta";

type Values = QuoteValues;
const EMPTY: Values = {
  name: "",
  phone: "",
  email: "",
  location: "",
  dogs: "",
  service: "",
  details: "",
  winterWaste: "",
};

const WINTER_WASTE_OPTIONS = ["Yes", "No", "Not sure"] as const;
const isOption = (v: string) => (SERVICE_FORM_OPTIONS as readonly string[]).includes(v);

// Seasonal wording. Never claims a booking is confirmed or promises a response time.
const HEADING = SEASON.advanceBooking
  ? "Get Your Free Estimate & Plan Spring Service"
  : "Get Your Free Estimate";
const SUBHEADING = SEASON.advanceBooking
  ? `Advance booking requests are open for ${SEASON.reopeningMonth}. Tell us a little about your yard and we'll be in touch to discuss your cleanup needs.`
  : "Tell us about your yard and your dogs and we'll follow up about the right service for your home.";
const SUCCESS_TEXT = SEASON.advanceBooking
  ? "Thanks for reaching out! We've received your request and will be in touch to discuss your free estimate and spring service."
  : "Thank you for reaching out to Paws & Pickup! We've received your request and will be in touch soon to discuss your free estimate.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Quote request form card. Delivery (Formspree) is handled by src/lib/form-submit.ts.
// The success state is shown only after Formspree confirms the submission.
export function QuoteFormCard({ id, className }: { id?: string; className?: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [honeypot, setHoneypot] = useState("");

  // Pre-select the service from a CTA click (same page) or ?service= (arriving
  // from another page). The visitor can still change it.
  useEffect(() => {
    const fromUrl =
      SERVICE_PARAMS[new URLSearchParams(window.location.search).get("service") ?? ""];
    if (fromUrl && isOption(fromUrl))
      setValues((v) => (v.service ? v : { ...v, service: fromUrl }));
    const onPreselect = (e: Event) => {
      const value = (e as CustomEvent<string>).detail;
      if (value && isOption(value)) {
        setValues((v) => ({ ...v, service: value }));
        setErrors(({ service: _drop, ...rest }) => rest);
      }
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  function update<K extends keyof Values>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const next: Partial<Record<keyof Values, string>> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your full name.";
    if (values.phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit phone number.";
    // Email is optional; if provided it must look valid.
    if (values.email.trim() && !EMAIL_RE.test(values.email.trim()))
      next.email = "Please enter a valid email address, or leave it blank.";
    if (values.location.trim().length < 3) next.location = "Please enter your city or ZIP code.";
    if (!values.dogs) next.dogs = "Please select the number of dogs.";
    if (!values.service) next.service = "Please select a service.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    const result = await submitQuote(values, honeypot);
    if (result.status === "success") {
      setStatus("success");
      setValues(EMPTY);
    } else {
      setStatus("error");
    }
  }

  const fieldBase =
    "h-12 w-full rounded-lg border bg-white px-4 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 focus:outline-none focus:ring-2 focus:ring-link/30";
  const fieldOk = "border-input focus:border-link";
  const fieldErr = "border-destructive focus:border-destructive";
  const labelCls = "mb-1.5 block text-sm font-bold text-primary";
  const errCls = "mt-1.5 text-xs font-semibold text-destructive";

  function err(key: keyof Values) {
    return errors[key] ? (
      <p id={`q-${key}-err`} role="alert" className={errCls}>
        {errors[key]}
      </p>
    ) : null;
  }
  const a11y = (key: keyof Values) => ({
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `q-${key}-err` : undefined,
  });

  return (
    <div
      id={id}
      className={
        "rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-35px_rgba(16,57,31,0.45)] sm:p-8" +
        (className ? ` ${className}` : "")
      }
    >
      <div className="mb-6">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
          {HEADING}
        </h2>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{SUBHEADING}</p>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="flex flex-col items-center rounded-2xl border border-border bg-secondary px-6 py-10 text-center"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-accent/30 text-primary">
            <CheckCircle2 className="size-8" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-primary">
            Thank You — We'll Be in Touch
          </h3>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
            {SUCCESS_TEXT}
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            Need to reach us sooner?{" "}
            <a href={BUSINESS_PHONE_TEL} className="font-bold text-primary hover:text-link">
              Call {BUSINESS_PHONE}
            </a>
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-6 text-sm font-bold text-link hover:underline"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form
          onSubmit={onSubmit}
          noValidate
          aria-busy={status === "submitting"}
          className="relative space-y-4"
        >
          {/* Honeypot: hidden from people, tempting to bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="q-website">Leave this field empty</label>
            <input
              id="q-website"
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="q-name" className={labelCls}>
              Full Name <span aria-hidden>*</span>
            </label>
            <input
              id="q-name"
              name="full_name"
              type="text"
              autoComplete="name"
              value={values.name}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your full name"
              className={`${fieldBase} ${errors.name ? fieldErr : fieldOk}`}
              {...a11y("name")}
            />
            {err("name")}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="q-phone" className={labelCls}>
                Phone Number <span aria-hidden>*</span>
              </label>
              <input
                id="q-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="(555) 555-5555"
                className={`${fieldBase} ${errors.phone ? fieldErr : fieldOk}`}
                {...a11y("phone")}
              />
              {err("phone")}
            </div>
            <div>
              <label htmlFor="q-email" className={labelCls}>
                Email Address <span className="font-medium text-muted-foreground">(optional)</span>
              </label>
              <input
                id="q-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="you@example.com"
                className={`${fieldBase} ${errors.email ? fieldErr : fieldOk}`}
                {...a11y("email")}
              />
              {err("email")}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="q-location" className={labelCls}>
                City or ZIP Code <span aria-hidden>*</span>
              </label>
              <input
                id="q-location"
                name="city_or_zip"
                type="text"
                autoComplete="postal-code"
                value={values.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Clinton Township or 48035"
                className={`${fieldBase} ${errors.location ? fieldErr : fieldOk}`}
                {...a11y("location")}
              />
              {err("location")}
            </div>
            <div>
              <label htmlFor="q-dogs" className={labelCls}>
                Number of Dogs <span aria-hidden>*</span>
              </label>
              <select
                id="q-dogs"
                name="number_of_dogs"
                value={values.dogs}
                onChange={(e) => update("dogs", e.target.value)}
                className={`${fieldBase} ${errors.dogs ? fieldErr : fieldOk} cursor-pointer`}
                {...a11y("dogs")}
              >
                <option value="" disabled>
                  Select…
                </option>
                {DOG_COUNT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {err("dogs")}
            </div>
          </div>

          <div>
            <label htmlFor="q-service" className={labelCls}>
              Desired Service <span aria-hidden>*</span>
            </label>
            <select
              id="q-service"
              name="desired_service"
              value={values.service}
              onChange={(e) => update("service", e.target.value)}
              className={`${fieldBase} ${errors.service ? fieldErr : fieldOk} cursor-pointer`}
              {...a11y("service")}
            >
              <option value="" disabled>
                Select a service…
              </option>
              {SERVICE_FORM_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {err("service")}
          </div>

          {SEASON.offseason && (
            <div>
              <label htmlFor="q-winter" className={labelCls}>
                Is there accumulated dog waste from the winter?{" "}
                <span className="font-medium text-muted-foreground">(optional)</span>
              </label>
              <select
                id="q-winter"
                name="accumulated_winter_waste"
                value={values.winterWaste}
                onChange={(e) => update("winterWaste", e.target.value)}
                className={`${fieldBase} ${fieldOk} cursor-pointer`}
              >
                <option value="">Select…</option>
                {WINTER_WASTE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="q-details" className={labelCls}>
              Additional Details{" "}
              <span className="font-medium text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="q-details"
              name="additional_details"
              rows={4}
              value={values.details}
              onChange={(e) => update("details", e.target.value)}
              placeholder="Tell us about your yard, gate access, or anything else we should know."
              className="w-full rounded-lg border border-input bg-white px-4 py-3 text-base text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-link focus:outline-none focus:ring-2 focus:ring-link/30"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className={ctaButton({ variant: "solid", size: "lg" }) + " w-full"}
          >
            {status === "submitting" ? "Sending…" : "Request My Free Estimate"}
          </button>

          {status === "error" && (
            <p role="alert" className="text-center text-sm font-semibold text-destructive">
              We couldn't send your request, but your information is still here. Please try again,
              or call us at{" "}
              <a href={BUSINESS_PHONE_TEL} className="underline">
                {BUSINESS_PHONE}
              </a>
              .
            </p>
          )}
        </form>
      )}
    </div>
  );
}
