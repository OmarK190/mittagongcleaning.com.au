import Link from "next/link";
import type { Metadata } from "next";
import { SUBURBS } from "@/config/suburbs";
import { AREAS_BANNER } from "@/config/images";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteImage } from "@/components/ui/SiteImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleaning suburbs — Mittagong and the Southern Highlands",
  description:
    "Mittagong Cleaning covers 20 Southern Highlands suburbs from Mittagong to Bundanoon, with $0 travel loading and dedicated local pages.",
  path: "/areas",
});

export default function AreasIndexPage() {
  return (
    <div className="container-page py-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Areas" }]} />
      <h1 className="mt-6 font-display text-4xl text-olive sm:text-5xl">Mittagong and 19 nearby suburbs</h1>
      <p className="mt-4 max-w-2xl text-muted">
        A service-area business — no published street address. Each suburb page has local property context, not copied
        boilerplate. $0 travel loading on every suburb listed.
      </p>
      <SiteImage
        photo={AREAS_BANNER}
        sizes="(max-width: 1024px) calc(100vw - 2rem), 1120px"
        className="mt-8"
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUBURBS.map((suburb) => (
          <Link key={suburb.slug} href={`/areas/${suburb.slug}`} className="card p-5 no-underline hover:border-parade">
            <p className="text-xs font-semibold uppercase tracking-wide text-parade">{suburb.postcode}</p>
            <h2 className="mt-1 font-display text-2xl text-olive">{suburb.name}</h2>
            <p className="mt-2 text-sm text-muted">{suburb.propertyTypes.join(" · ")}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
