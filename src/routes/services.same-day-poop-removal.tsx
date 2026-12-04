import { createFileRoute, notFound } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/site-layout";
import { ServicePage } from "@/components/site/service-page";
import { isServiceEnabled, SERVICES } from "@/lib/services-data";
import { breadcrumbJsonLd, faqJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";

const service = SERVICES.sameDay;

export const Route = createFileRoute("/services/same-day-poop-removal")({
  // Services removed from site.config.json → services.enabled return a 404.
  beforeLoad: () => {
    if (!isServiceEnabled("sameDay")) throw notFound();
  },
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
  component: SameDayPoopRemovalPage,
});

function SameDayPoopRemovalPage() {
  return (
    <SiteLayout>
      <ServicePage service={service} />
    </SiteLayout>
  );
}
