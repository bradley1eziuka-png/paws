import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/site-layout";
import { ServicePage } from "@/components/site/service-page";
import { SPRING_SERVICE } from "@/lib/spring-data";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";

const service = SPRING_SERVICE;

// Evergreen seasonal landing page: no year in the URL, and it stays indexable
// all year. Seasonal wording comes from site.config.json → season.
export const Route = createFileRoute("/services/spring-dog-poop-cleanup")({
  head: () =>
    pageHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
      image: service.heroImage,
      jsonLd: [
        serviceJsonLd(service),
        breadcrumbJsonLd([{ name: service.title, path: service.path }]),
        faqJsonLd(service.faqs),
      ],
    }),
  component: SpringCleanupPage,
});

function SpringCleanupPage() {
  return (
    <SiteLayout formOnPage>
      <ServicePage service={service} withForm />
    </SiteLayout>
  );
}
