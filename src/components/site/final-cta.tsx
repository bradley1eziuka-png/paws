import { ArrowRight, Phone } from "lucide-react";

import { BUSINESS_PHONE, BUSINESS_PHONE_TEL, COPY } from "@/lib/site-config";
import { IMAGES } from "@/lib/site-images";
import { GOOGLE_RATING } from "@/lib/reviews";
import { SEASON } from "@/lib/season";
import { ctaButton } from "./buttons";
import { QuoteCta } from "./quote-cta";
import { GoogleG, Stars } from "./review-carousel";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden bg-primary">
      <div className="absolute inset-0 -z-10">
        <img
          src={IMAGES.happyDog}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/90 to-primary/75" />
      </div>

      <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24 lg:py-28">
        <h2 className="font-display text-balance text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {COPY.finalCta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/85">
          {COPY.finalCta.body}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <QuoteCta source="final-cta" variant="lime" size="lg">
            {SEASON.ctaLabel}
            <ArrowRight className="size-4" />
          </QuoteCta>
          <a
            href={BUSINESS_PHONE_TEL}
            className={ctaButton({ variant: "outlineLight", size: "lg" })}
          >
            <Phone className="size-4" />
            Call {BUSINESS_PHONE}
          </a>
        </div>

        {GOOGLE_RATING && (
          <a
            href="/#reviews"
            data-cta-source="final-reviews"
            className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-bold text-white/90 underline-offset-4 hover:text-white hover:underline"
          >
            <Stars decorative className="gap-px [&_svg]:size-4" />
            <GoogleG className="size-4" />
            {`${GOOGLE_RATING.value} on Google · ${GOOGLE_RATING.count} Reviews`}
          </a>
        )}
      </div>
    </section>
  );
}
