import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site/site-layout";
import { CityPage } from "@/components/site/city-page";
import { CITY_BY_NAME } from "@/lib/cities";
import { breadcrumbJsonLd, cityServiceJsonLd, faqJsonLd, pageHead } from "@/lib/seo";

const city = CITY_BY_NAME["Warren"]!;

export const Route = createFileRoute("/service-areas/warren")({
  head: () =>
    pageHead({
      title: city.metaTitle,
      description: city.metaDescription,
      path: city.path,
      image: city.image,
      jsonLd: [
        cityServiceJsonLd(city),
        breadcrumbJsonLd([
          { name: "Service Areas", path: "/service-areas" },
          { name: city.name, path: city.path },
        ]),
        faqJsonLd(city.faqs),
      ],
    }),
  component: WarrenPage,
});

function WarrenPage() {
  return (
    <SiteLayout formOnPage>
      <CityPage city={city} />
    </SiteLayout>
  );
}
