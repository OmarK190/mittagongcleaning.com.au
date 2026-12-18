import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getService } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";
import { SITE } from "@/config/site";
import { SERVICE_PHOTOS } from "@/config/images";
import { ServiceLeadForm } from "@/components/forms/ServiceLeadForm";
import { FaqList } from "@/components/ui/FaqList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteImage } from "@/components/ui/SiteImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/config/site";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.label} in Mittagong`,
    description: service.summary,
    path: service.href,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const photo = SERVICE_PHOTOS[service.slug];

  return (
    <div className="container-page py-10">
      <JsonLd
        data={serviceSchema(
          service.slug,
          service.label,
          service.summary,
          absoluteUrl(service.href),
          service.fromCents,
          photo.src,
        )}
      />
      <JsonLd data={faqSchema(service.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.label, path: service.href },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Services", href: "/services" },
          { name: service.shortLabel },
        ]}
      />

      <section className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-semibold text-parade">{service.fromLabel} incl. GST</p>
          <h1 className="mt-2 font-display text-4xl text-olive sm:text-5xl">
            {service.label} in Mittagong and the Southern Highlands
          </h1>
          <SiteImage
            photo={photo}
            sizes="(max-width: 1024px) calc(100vw - 2rem), 560px"
            className="mt-6"
          />
          <p className="mt-4 text-lg leading-relaxed text-muted">{service.intro}</p>
          <p className="mt-4 text-sm text-muted">{service.whoFor}</p>
        </div>
        <ServiceLeadForm service={service} />
      </section>

      <section className="mt-14">
        <h2 className="font-display text-3xl text-olive">{service.checklistTitle}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {service.checklist.map((group) => (
            <div key={group.heading} className="card p-5">
              <h3 className="font-semibold">{group.heading}</h3>
              <ul className="mt-3 space-y-2 text-sm">
                {group.items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Pricing notes</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {service.pricingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/pricing" className="font-semibold text-parade underline">
              Full price tables
            </Link>
          </p>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Not included unless quoted</h2>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {service.notIncluded.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-olive">Questions about {service.shortLabel.toLowerCase()}</h2>
        <div className="mt-6">
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-olive">Booked across the Southern Highlands</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {SUBURBS.slice(0, 12).map((suburb) => (
            <Link
              key={suburb.slug}
              href={`/areas/${suburb.slug}`}
              className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm hover:border-parade"
            >
              {suburb.name}
            </Link>
          ))}
        </div>
      </section>

      <p className="mt-10 text-sm text-muted">
        Call{" "}
        <a className="font-semibold text-parade underline" href={SITE.phoneHref}>
          {SITE.phoneDisplay}
        </a>{" "}
        or use the form — {SITE.responsePromise}.
      </p>
    </div>
  );
}
