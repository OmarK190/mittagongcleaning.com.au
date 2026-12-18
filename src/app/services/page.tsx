import Link from "next/link";
import type { Metadata } from "next";
import { SERVICES } from "@/config/services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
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
          <Link key={service.slug} href={service.href} className="card p-6 no-underline hover:border-parade">
            <p className="text-sm font-semibold text-parade">{service.fromLabel}</p>
            <h2 className="mt-1 font-display text-2xl text-olive">{service.label}</h2>
            <p className="mt-2 text-sm text-muted">{service.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
