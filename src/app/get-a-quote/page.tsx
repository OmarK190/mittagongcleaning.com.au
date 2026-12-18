import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { resolveServiceQuery } from "@/config/services";
import { suburbByName } from "@/config/suburbs";

export const metadata: Metadata = pageMetadata({
  title: "Get a free cleaning quote in Mittagong",
  description:
    "Request a free Mittagong Cleaning quote. No card needed. Quote within 2 hours, 9:00 AM – 9:00 PM, seven days.",
  path: "/get-a-quote",
});

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; suburb?: string }>;
}) {
  const params = await searchParams;
  const service = resolveServiceQuery(params.service)?.formLabel;
  const suburb = params.suburb ? suburbByName(params.suburb)?.name ?? params.suburb : undefined;

  return (
    <div className="container-page grid gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Get a quote", path: "/get-a-quote" },
        ])}
      />
      <div>
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Get a quote" }]} />
        <h1 className="mt-6 font-display text-4xl text-olive sm:text-5xl">Get a free quote</h1>
        <p className="mt-4 text-muted">
          No card needed. {SITE.responsePromise}. We confirm the final quote once we verify the property’s actual size
          and condition.
        </p>
        <ol className="mt-8 space-y-4">
          {[
            ["Send the form", "Service, suburb, size or detail, and a number we can call."],
            ["We quote", "Within 2 hours between 9:00 AM and 9:00 PM, seven days."],
            ["You decide", "Pay upfront or after the clean. Card, Klarna, Afterpay, Zip or bank transfer."],
          ].map(([title, body], index) => (
            <li key={title} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-parade text-sm font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-sm text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm">
          Prefer to talk now?{" "}
          <a className="font-semibold text-parade underline" href={SITE.phoneHref}>
            {SITE.phoneDisplay}
          </a>
        </p>
      </div>
      <QuoteForm defaultService={service} defaultSuburb={suburb} />
    </div>
  );
}
