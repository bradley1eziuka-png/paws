import { createContext, useContext, type ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { SERVICE_PARAMS } from "@/lib/services-data";
import { ctaButton } from "./buttons";

// Where "Get My Free Estimate" buttons point.
//  • "#quote"  → the page embeds the estimate form (homepage, spring page, city
//                pages), so the button scrolls to it in place.
//  • "/#quote" → every other page sends visitors to the homepage form.
export const QuoteTargetContext = createContext<"#quote" | "/#quote">("/#quote");
export const useQuoteTarget = () => useContext(QuoteTargetContext);

/** Window event the form listens to so a CTA can pre-select the service. */
export const PRESELECT_EVENT = "pp:preselect";

type QuoteCtaProps = Omit<ComponentProps<"a">, "href"> &
  VariantProps<typeof ctaButton> & {
    /** Value from SERVICE_FORM_OPTIONS to pre-select (user can still change it). */
    service?: string;
    /**
     * Where this CTA lives, e.g. "hero-primary", "pricing-weekly", "promo".
     * Rendered as data-cta-source so analytics can be added later without
     * touching components. Contains no personal data.
     */
    source: string;
  };

export function QuoteCta({
  service,
  source,
  variant,
  size,
  className,
  onClick,
  ...props
}: QuoteCtaProps) {
  const target = useQuoteTarget();
  const param = service
    ? Object.entries(SERVICE_PARAMS).find(([, label]) => label === service)?.[0]
    : undefined;
  // Same page: plain #quote anchor. Other pages: /?service=…#quote so the
  // homepage form opens with the service already chosen.
  const href = target === "#quote" ? "#quote" : param ? `/?service=${param}#quote` : "/#quote";
  return (
    <a
      href={href}
      data-cta-source={source}
      {...(service ? { "data-cta-service": service } : {})}
      className={cn(variant || size ? ctaButton({ variant, size }) : undefined, className)}
      onClick={(e) => {
        if (service) window.dispatchEvent(new CustomEvent(PRESELECT_EVENT, { detail: service }));
        onClick?.(e);
      }}
      {...props}
    />
  );
}
