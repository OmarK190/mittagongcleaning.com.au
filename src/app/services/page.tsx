import type { Metadata } from "next";
import { SERVICES } from "@/config/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { allServicesOfferCatalog, breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleaning services in Mittagong",
  description:
    "House, deep, end of lease, aged care, window, Airbnb, carpet, oven, pressure washing and new-build cleaning across Mittagong and the Southern Highlands.",
  path: "/services",
});

export default function ServicesIndexPage() {
  return (
    <div className="container-page py-10">
      <JsonLd data={allServicesOfferCatalog()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Services" }]} />
      <h1 className="mt-6 font-display text-4xl text-olive sm:text-5xl">Cleaning services</h1>
      <p className="mt-4 max-w-2xl text-muted">
        Ten published services, each with a checklist, exact prices and a quote form. No invented packages.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {SERVICES.map((service) => (
          <ServiceCard key={service.slug} service={service} titleAs="h2" />
        ))}
      </div>
    </div>
  );
}
