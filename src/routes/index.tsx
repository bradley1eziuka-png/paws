import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/site-layout";
import { Hero } from "@/components/site/hero";
import { PricingSection } from "@/components/site/pricing-section";
import { PromoSection } from "@/components/site/promo-section";
import { Services } from "@/components/site/services";
import { WhyChooseUs } from "@/components/site/why-choose-us";
import { Process } from "@/components/site/process";
import { ReviewsSection } from "@/components/site/reviews-section";
import { Trust } from "@/components/site/trust";
import { ServiceAreas } from "@/components/site/service-areas";
import { Faq } from "@/components/site/faq";
import { FinalCta } from "@/components/site/final-cta";
import { QuoteSection } from "@/components/site/quote-section";
import { COPY } from "@/lib/site-config";
import {
  faqJsonLd,
  HOME_DESCRIPTION,
  HOME_TITLE,
  localBusinessJsonLd,
  pageHead,
  websiteJsonLd,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      path: "/",
      jsonLd: [localBusinessJsonLd(), websiteJsonLd(), faqJsonLd(COPY.faqs)],
    }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout formOnPage>
      <Hero />
      <PromoSection source="home-promo" />
      <Services />
      <PricingSection source="home-pricing" offerHref="#offer" />
      <WhyChooseUs />
      <ReviewsSection source="home-reviews" />
      <Trust />
      <Process />
      <ServiceAreas compact />
      <Faq />
      <FinalCta />
      <QuoteSection />
    </SiteLayout>
  );
}
