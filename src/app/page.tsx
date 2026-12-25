import Link from "next/link";
import { SITE } from "@/config/site";
import { SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";
import { HOME_FAQS } from "@/config/homeFaqs";
import { AREAS_BANNER, HERO_PHOTO } from "@/config/images";
import {
  POLICIES,
  PROPERTY_SIZES,
  formatAudFromCents,
  formatAudPair,
  regularHouseCents,
} from "@/config/pricing";
import { CallbackForm } from "@/components/forms/CallbackForm";
import { PriceEstimator } from "@/components/pricing/PriceEstimator";
import { FaqList } from "@/components/ui/FaqList";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SiteImage } from "@/components/ui/SiteImage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema, allServicesOfferCatalog } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema(HOME_FAQS)} />
      <JsonLd data={allServicesOfferCatalog()} />

      <section className="relative overflow-hidden bg-olive text-cream">
        <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden="true">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-parade blur-3xl" />
          <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-gold/40 blur-3xl" />
        </div>
        <div className="container-page relative grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <SiteImage
              photo={HERO_PHOTO}
              priority
              sizes="(max-width: 1024px) calc(100vw - 2rem), 600px"
              className="mb-6"
              radiusClass="rounded-2xl"
            />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Mittagong NSW 2575 · Southern Highlands
            </p>
            <h1 className="mt-4 max-w-xl font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
              Cleaning for Mittagong and the Southern Highlands, at the published price.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-sand">
              Vetted, police-checked and public-liability insured cleaners for heritage cottages, town homes, garden
              estates and country houses from Mittagong to Bundanoon. Quote within 2 hours. $0 travel loading.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>✓ {SITE.trustLine}</li>
              <li>✓ {SITE.responsePromise}</li>
              <li>✓ Free quote, no card needed · pay after the clean if you prefer</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-a-quote" className="btn btn-primary">
                Get a free quote
              </Link>
              <a href={SITE.phoneHref} className="btn bg-paper text-olive hover:bg-cream">
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
          <CallbackForm heading="Request a call-back" cta="Get a free quote" />
        </div>
      </section>

      <section className="border-b border-line bg-paper">
        <div className="container-page grid gap-6 py-8 sm:grid-cols-3">
          {[
            { title: "Vetted & insured", body: SITE.trustLine },
            { title: "2-hour quote", body: SITE.responsePromise },
            { title: "$0 travel loading", body: "No call-out or booking fee across all 20 published suburbs." },
          ].map((item) => (
            <div key={item.title}>
              <p className="font-semibold text-olive">{item.title}</p>
              <p className="mt-1 text-sm text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-parade">Services</p>
          <h2 className="mt-2 font-display text-4xl text-olive">What needs sorting in the Highlands?</h2>
          <p className="mt-3 text-muted">
            Every service has a published price. Tap through for the checklist, extras and a service-specific quote
            form.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-16">
        <div className="container-page">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-parade">Transparent pricing</p>
            <h2 className="mt-2 font-display text-4xl text-olive">Starting prices by property size</h2>
            <p className="mt-3 text-muted">
              End of lease and deep cleaning share the same prices. Regular house cleaning is 75% of that rate.{" "}
              {POLICIES.noFrequencyDiscount}
            </p>
          </div>
          <div className="mb-10 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-olive text-cream">
                <tr>
                  <th className="px-4 py-3 font-semibold">Property size</th>
                  <th className="px-4 py-3 font-semibold">End of lease / deep (incl GST)</th>
                  <th className="px-4 py-3 font-semibold">Ex GST</th>
                  <th className="px-4 py-3 font-semibold">Regular house (incl GST)</th>
                  <th className="px-4 py-3 font-semibold">Ex GST</th>
                </tr>
              </thead>
              <tbody>
                {PROPERTY_SIZES.map((size) => {
                  const eol = formatAudPair(size.endOfLeaseCents);
                  const regular = formatAudPair(regularHouseCents(size.endOfLeaseCents));
                  return (
                    <tr key={size.key} className="border-t border-line">
                      <td className="px-4 py-3 font-semibold">{size.label}</td>
                      <td className="px-4 py-3">{eol.incl}</td>
                      <td className="px-4 py-3 text-muted">{eol.ex}</td>
                      <td className="px-4 py-3">{regular.incl}</td>
                      <td className="px-4 py-3 text-muted">{regular.ex}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mb-8 text-sm text-muted">
            Larger than 4 bedrooms: custom quote. Aged care cleaning is hourly at $60.50 incl. GST, from{" "}
            {formatAudFromCents(12100)}.
          </p>
          <PriceEstimator compact />
          <p className="mt-4">
            <Link href="/pricing" className="font-semibold text-parade underline">
              Full pricing, extras and policies
            </Link>
          </p>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SiteImage
            photo={AREAS_BANNER}
            sizes="(max-width: 1024px) calc(100vw - 2rem), 480px"
          />
          <div>
            <h2 className="font-display text-4xl text-olive">Suburbs we cover</h2>
            <p className="mt-3 max-w-2xl text-muted">
              Twenty Southern Highlands suburbs, each with its own page — not thin copies. $0 travel loading on all of
              them.
            </p>
          </div>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SUBURBS.map((suburb) => (
            <li key={suburb.slug}>
              <Link
                href={`/areas/${suburb.slug}`}
                className="block rounded-xl border border-line bg-paper px-3 py-3 text-sm font-semibold hover:border-parade"
              >
                {suburb.name}
                <span className="mt-1 block text-xs font-normal text-muted">{suburb.postcode}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper py-16">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl text-olive">Questions before you book</h2>
            <p className="mt-3 text-muted">Short, factual answers. No invented reviews or ratings.</p>
          </div>
          <FaqList faqs={HOME_FAQS} />
        </div>
      </section>

      <section className="container-page py-16">
        <div className="card bg-olive p-8 text-cream sm:p-12">
          <h2 className="font-display text-4xl">Ready for a quote in Mittagong?</h2>
          <p className="mt-3 max-w-xl text-sand">
            {SITE.responsePromise}. No card needed to enquire. Pay upfront or after the clean.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/get-a-quote" className="btn btn-primary">
              Get a free quote
            </Link>
            <a href={SITE.phoneHref} className="btn bg-paper text-olive">
              Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
