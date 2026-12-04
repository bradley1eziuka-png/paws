import { ArrowRight } from "lucide-react";

import { COPY } from "@/lib/site-config";
import { IMAGES } from "@/lib/site-images";
import { IMAGE_ALTS } from "@/lib/services-data";
import { SectionHeading } from "./section-heading";
import { ctaButton } from "./buttons";

// "About" section (kept as trust.tsx so the template's structure is intact).
export function Trust() {
  return (
    <section id="about" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-[0_30px_60px_-30px_rgba(16,57,31,0.45)]">
            <img
              src={IMAGES.about}
              alt={IMAGE_ALTS.about}
              loading="lazy"
              width={1400}
              height={1188}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 -right-3 hidden rounded-2xl bg-primary px-6 py-5 shadow-xl sm:block">
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.16em] text-accent">
              {COPY.about.badgeTitle}
            </p>
            <p className="mt-1 text-sm text-white/85">{COPY.about.badgeText}</p>
          </div>
        </div>

        <div>
          <SectionHeading align="left" eyebrow={COPY.about.eyebrow} title={COPY.about.title} />
          <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {COPY.about.body.split("\n\n").map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
          <div className="mt-8">
            <a href="/#quote" className={ctaButton({ variant: "solid", size: "md" })}>
              Get My Quote
              <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
