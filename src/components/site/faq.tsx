import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { COPY } from "@/lib/site-config";
import { SectionHeading } from "./section-heading";

// Accordion list. Answers stay in the server-rendered HTML (forceMount) and are
// hidden with CSS while collapsed, so crawlers and no-JS readers still see them.
export function FaqList({ faqs }: { faqs: readonly { q: string; a: string }[] }) {
  return (
    <Accordion type="single" collapsible className="mt-12 space-y-4">
      {faqs.map((faq, i) => (
        <AccordionItem
          key={faq.q}
          value={`item-${i}`}
          className="rounded-xl border border-border bg-card px-6 shadow-[0_2px_16px_-12px_rgba(0,0,0,0.14)]"
        >
          <AccordionTrigger className="py-5 text-left font-display text-base font-extrabold tracking-tight text-primary hover:no-underline">
            {faq.q}
          </AccordionTrigger>
          <AccordionContent
            forceMount
            className="pb-5 text-[0.95rem] leading-relaxed text-muted-foreground"
          >
            {faq.a}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Faq() {
  return (
    <section id="faq" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Questions & Answers"
          title="Frequently Asked Questions"
          description="Straightforward answers about pet waste removal with Paws & Pickup."
        />

        <FaqList faqs={COPY.faqs} />
      </div>
    </section>
  );
}
