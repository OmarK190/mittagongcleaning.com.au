import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getSuburb, nearbySuburbs, SUBURBS } from "@/config/suburbs";
import { SERVICES } from "@/config/services";
import { SITE } from "@/config/site";
import { AREAS_BANNER } from "@/config/images";
import {
  POLICIES,
  PROPERTY_SIZES,
  formatAudFromCents,
  regularHouseCents,
} from "@/config/pricing";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { FaqList } from "@/components/ui/FaqList";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SiteImage } from "@/components/ui/SiteImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/config/site";

export function generateStaticParams() {
  return SUBURBS.map((suburb) => ({ slug: suburb.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const suburb = getSuburb(slug);
  if (!suburb) return {};
  return pageMetadata({
    title: `Cleaners in ${suburb.name} ${suburb.postcode}`,
    description: `${suburb.headline}. Published prices, $0 travel loading, quote within 2 hours.`,
    path: `/areas/${suburb.slug}`,
    keywords: [`${suburb.name} cleaning`, `cleaners ${suburb.name}`, `end of lease cleaning ${suburb.name}`],
  });
}

export default async function SuburbPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const suburb = getSuburb(slug);
  if (!suburb) notFound();
  const nearby = nearbySuburbs(suburb);
  const studio = PROPERTY_SIZES[0]!;
  const two = PROPERTY_SIZES[2]!;
  const faqs = [
    ...suburb.faqs,
    {
      question: `How much is house cleaning in ${suburb.name}?`,
      answer: `Regular house cleaning starts at ${formatAudFromCents(regularHouseCents(studio.endOfLeaseCents))} for a studio and ${formatAudFromCents(regularHouseCents(two.endOfLeaseCents))} for 2 bedrooms, incl. GST. ${POLICIES.travel}`,
    },
    {
      question: `Do you charge extra to travel to ${suburb.name}?`,
      answer: `No. ${suburb.name} ${suburb.postcode} is a published suburb with $0 travel loading, no call-out fee and no booking fee.`,
    },
  ];

  return (
    <div className="container-page py-10">
      <JsonLd
        data={serviceSchema(
          suburb.slug,
          `Cleaning in ${suburb.name}`,
          suburb.headline,
          absoluteUrl(`/areas/${suburb.slug}`),
          regularHouseCents(studio.endOfLeaseCents),
          AREAS_BANNER.src,
        )}
      />
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Areas", path: "/areas" },
          { name: suburb.name, path: `/areas/${suburb.slug}` },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Areas", href: "/areas" },
          { name: suburb.name },
        ]}
      />

      <section className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-parade">
            {suburb.name} NSW {suburb.postcode}
          </p>
          <h1 className="mt-2 font-display text-4xl text-olive sm:text-5xl">{suburb.headline}</h1>
          <SiteImage
            photo={{
              ...AREAS_BANNER,
              alt: `Sandstone terrace, timber French doors and pines typical of homes we clean in ${suburb.name}`,
            }}
            sizes="(max-width: 1024px) calc(100vw - 2rem), 560px"
            className="mt-6"
          />
          <p className="mt-4 text-lg leading-relaxed text-muted">{suburb.intro}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">{suburb.local}</p>
          <p className="mt-4 text-sm text-muted">
            <span className="font-semibold text-ink">Typical properties: </span>
            {suburb.propertyTypes.join(", ")}.
          </p>
        </div>
        <CallbackForm
          suburb={suburb.name}
          heading={`Get a ${suburb.name} quote`}
          intro={`${SITE.responsePromise}. Suburb is set to ${suburb.name}.`}
        />
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Starting prices in {suburb.name}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>Studio regular house cleaning {formatAudFromCents(regularHouseCents(studio.endOfLeaseCents))} incl. GST</li>
            <li>2-bedroom regular {formatAudFromCents(regularHouseCents(two.endOfLeaseCents))} · deep / end of lease {formatAudFromCents(two.endOfLeaseCents)}</li>
            <li>Aged care from {formatAudFromCents(12100)} (2-hour minimum)</li>
          </ul>
          <p className="mt-4 text-sm">
            <Link href="/pricing" className="font-semibold text-parade underline">
              Full pricing tables
            </Link>
          </p>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Access notes</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{suburb.parking}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{suburb.servicesAngle}</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-olive">Services in {suburb.name}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <Link key={service.slug} href={service.href} className="rounded-xl border border-line bg-paper px-4 py-3 text-sm font-semibold hover:border-parade">
              {service.label}
              <span className="mt-1 block font-normal text-muted">{service.fromLabel}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-3xl text-olive">Local questions</h2>
        <div className="mt-6">
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-olive">Nearby suburbs</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {nearby.map((item) => (
            <Link
              key={item.slug}
              href={`/areas/${item.slug}`}
              className="rounded-full border border-line bg-paper px-3 py-1.5 text-sm hover:border-parade"
            >
              {item.name} {item.postcode}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
