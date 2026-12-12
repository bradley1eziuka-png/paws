import { useEffect, useState, type ReactNode } from "react";
import { Phone } from "lucide-react";

import { captureAttribution } from "@/lib/attribution";
import { BUSINESS_PHONE, BUSINESS_PHONE_TEL } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { ctaButton } from "./buttons";
import { AnnouncementBar } from "./announcement-bar";
import { Header } from "./header";
import { Footer } from "./footer";
import { QuoteTargetContext, useQuoteTarget } from "./quote-cta";

const isField = (el: EventTarget | null) =>
  el instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName);

// On mobile a slim bottom bar keeps Call and Get My Quote one tap away while
// scrolling. It steps out of the way (and out of the tab order) while the quote
// section is on screen or any form field has focus, so it can never cover a
// field, the submit button, the hero buttons or the keyboard's working area.
function MobileCtaBar() {
  const [quoteVisible, setQuoteVisible] = useState(false);
  const [fieldFocused, setFieldFocused] = useState(false);

  useEffect(() => {
    // Hide the bar while the quote section or the hero's own Call / Quote
    // buttons are on screen: the same actions are already visible there, and the
    // bar would otherwise sit on top of them on short phones.
    const targets = [
      ...document.querySelectorAll<HTMLElement>(
        '#quote, #top a[href^="tel:"], #top [data-cta-source]',
      ),
    ];
    const visible = new Set<Element>();
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setQuoteVisible(visible.size > 0);
      });
      targets.forEach((t) => io!.observe(t));
    }
    const onIn = (e: FocusEvent) => isField(e.target) && setFieldFocused(true);
    const onOut = (e: FocusEvent) => isField(e.target) && setFieldFocused(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      io?.disconnect();
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, []);

  const quoteTarget = useQuoteTarget();
  const hidden = quoteVisible || fieldFocused;
  return (
    <div
      aria-label="Quick contact"
      role="region"
      data-hidden={hidden}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-background/95 px-3 py-2.5 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.25)] backdrop-blur-md transition-transform duration-200 lg:hidden",
        hidden && "invisible translate-y-full",
      )}
    >
      <a href={BUSINESS_PHONE_TEL} className={ctaButton({ variant: "solid", size: "md" })}>
        <Phone className="size-4" />
        Call Now
        <span className="sr-only">: {BUSINESS_PHONE}</span>
      </a>
      <a
        href={quoteTarget}
        data-cta-source="mobile-bar-estimate"
        className={ctaButton({ variant: "lime", size: "md" })}
      >
        Free Estimate
      </a>
    </div>
  );
}

// Shared chrome (sticky header, seasonal announcement, footer, mobile CTA bar)
// used by the homepage and every inner page. Pass `formOnPage` on pages that
// embed the estimate form so every "Get My Free Estimate" button scrolls to it
// instead of leaving the page.
export function SiteLayout({
  children,
  formOnPage = false,
}: {
  children: ReactNode;
  formOnPage?: boolean;
}) {
  // Remember recognised utm_* parameters and the landing page for this session.
  useEffect(() => captureAttribution(), []);
  return (
    <QuoteTargetContext.Provider value={formOnPage ? "#quote" : "/#quote"}>
      <div className="relative overflow-x-hidden pb-[4.5rem] lg:pb-0">
        <Header />
        <AnnouncementBar />
        <main>{children}</main>
        <Footer />
        <MobileCtaBar />
      </div>
    </QuoteTargetContext.Provider>
  );
}
