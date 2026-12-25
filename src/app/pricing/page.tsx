import Link from "next/link";
import type { Metadata } from "next";
import { SITE } from "@/config/site";
import {
  AIRBNB,
  EXTRAS,
  HOURLY,
  NEW_BUILD,
  POLICIES,
  PRESSURE,
  PROPERTY_SIZES,
  WINDOWS,
  formatAudFromCents,
  formatAudPair,
  regularHouseCents,
} from "@/config/pricing";
import { PriceEstimator } from "@/components/pricing/PriceEstimator";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cleaning prices in Mittagong & the Southern Highlands",
  description:
    "Published GST-inclusive prices for house, deep, end of lease, aged care, windows, Airbnb, carpets, ovens, pressure washing and new-build cleaning in Mittagong NSW.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="container-page py-10">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Pricing" }]} />
      <h1 className="mt-6 max-w-3xl font-display text-4xl text-olive sm:text-5xl">
        Cleaning prices for Mittagong and the Southern Highlands
      </h1>
      <p className="mt-4 max-w-2xl text-muted">
        Every service has a published price. Incl. GST is what you pay; ex-GST is incl ÷ 1.1. {POLICIES.fixedPrice}{" "}
        {POLICIES.travel}
      </p>

      <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-paper">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="bg-olive text-cream">
            <tr>
              <th className="px-4 py-3">Property size</th>
              <th className="px-4 py-3">End of lease / deep incl GST</th>
              <th className="px-4 py-3">Ex GST</th>
              <th className="px-4 py-3">Regular house incl GST</th>
              <th className="px-4 py-3">Ex GST</th>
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
                  <td className="px-4 py-3">{eol.ex}</td>
                  <td className="px-4 py-3">{regular.incl}</td>
                  <td className="px-4 py-3">{regular.ex}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-muted">Larger than 4 bedrooms: custom quote. Regular house cleaning is 75% of the end-of-lease rate. Regular house cleaning does not include a re-clean guarantee.</p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Hourly & aged care</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              {formatAudFromCents(HOURLY.rateInclCents)}/hr incl. GST ({formatAudFromCents(HOURLY.rateExCents)}/hr ex GST)
            </li>
            <li>Only aged care / home care cleaning is charged hourly</li>
            <li>
              Minimum {HOURLY.minimumHours} hours (from {formatAudFromCents(HOURLY.minimumCents)}), booked in{" "}
              {HOURLY.hourStep}-hour increments
            </li>
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="font-display text-2xl text-olive">Other services</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              Windows: {formatAudFromCents(WINDOWS.perWindowCents)} per standard window,{" "}
              {formatAudFromCents(WINDOWS.standaloneMinimumCents)} minimum; upper-storey outside{" "}
              {formatAudFromCents(WINDOWS.upperStoreyOutsideCents)}
            </li>
            <li>
              Airbnb: from {formatAudFromCents(AIRBNB.fromCents)}; linen {formatAudFromCents(AIRBNB.linenPerBedroomCents)}{" "}
              per bedroom; urgent {formatAudFromCents(AIRBNB.urgentFeeCents)}; 24 hours&apos; notice
            </li>
            <li>
              Pressure washing: {formatAudFromCents(PRESSURE.perSqmCents)}/m²,{" "}
              {formatAudFromCents(PRESSURE.drivewayMinimumCents)} minimum for driveways
            </li>
            <li>
              New build (developers): {formatAudFromCents(NEW_BUILD.perSqmCents)}/m² covered area — {NEW_BUILD.includes}
            </li>
          </ul>
        </div>
      </div>

      <h2 className="mt-12 font-display text-3xl text-olive">Add-ons & extras (incl. GST)</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-paper">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-cream">
            <tr>
              <th className="px-4 py-3">Extra</th>
              <th className="px-4 py-3">Price incl GST</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            <tr>
              <td className="px-4 py-3">Carpet steam cleaning, 1–3 rooms</td>
              <td className="px-4 py-3">
                {formatAudFromCents(EXTRAS.carpet.perRoomSmallCents)} per room, {formatAudFromCents(EXTRAS.carpet.minimumCents)}{" "}
                minimum
              </td>
            </tr>
            <tr>
              <td className="px-4 py-3">Carpet steam cleaning, 4 or more rooms</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.carpet.perRoomLargeCents)} per room for all rooms</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.oven.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.oven.unitCents)} per oven</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.windows.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.windows.unitCents)} per window</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.slidingDoor.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.slidingDoor.unitCents)} per door</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.windowSill.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.windowSill.unitCents)} per sill</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.rangeTop.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.rangeTop.unitCents)}</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.fridgeSingle.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.fridgeSingle.unitCents)}</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.fridgeDouble.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.fridgeDouble.unitCents)}</td>
            </tr>
            <tr>
              <td className="px-4 py-3">{EXTRAS.showerScreen.label}</td>
              <td className="px-4 py-3">{formatAudFromCents(EXTRAS.showerScreen.unitCents)} per screen</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-12">
        <PriceEstimator />
      </div>

      <section className="mt-12 grid gap-4 md:grid-cols-2">
        {[
          ["Fixed price", POLICIES.fixedPrice],
          ["Frequency", POLICIES.noFrequencyDiscount],
          ["Travel", POLICIES.travel],
          ["Payment", POLICIES.payment],
          ["Re-clean", POLICIES.reclean],
          ["End of lease", POLICIES.endOfLease],
          ["Cancellations", POLICIES.cancellations],
        ].map(([title, body]) => (
          <div key={title} className="card p-5">
            <h3 className="font-semibold text-olive">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
          </div>
        ))}
      </section>

      <p className="mt-10 text-sm">
        Questions on a specific job?{" "}
        <Link href="/get-a-quote" className="font-semibold text-parade underline">
          Get a free quote
        </Link>{" "}
        or call {SITE.phoneDisplay}. See also{" "}
        <Link href="/terms" className="underline">
          terms
        </Link>
        .
      </p>
    </div>
  );
}
