import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { POLICIES } from "@/config/pricing";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of booking",
  description: "Mittagong Cleaning booking terms: published prices, payment, re-clean, cancellations and end-of-lease conditions.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="container-page prose-none max-w-3xl py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms" }]} />
      <h1 className="mt-6 font-display text-4xl text-olive">Terms of booking</h1>
      <p className="mt-4 text-muted">
        These terms match the published Cleaner at Door policies used by {SITE.brand}. They are written so you can
        decide before you enquire. ABN {SITE.abn}.
      </p>
      <section className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink">
        <div>
          <h2 className="font-display text-2xl text-olive">Quotes and the published checklist</h2>
          <p className="mt-2 text-muted">{POLICIES.fixedPrice} Your initial quote is based on the property description you provide. We confirm the final quote and scope once we verify the property’s actual size and condition.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Travel, weekends and frequency</h2>
          <p className="mt-2 text-muted">{POLICIES.travel} {POLICIES.noFrequencyDiscount}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Payment</h2>
          <p className="mt-2 text-muted">{POLICIES.payment}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Re-clean and refunds</h2>
          <p className="mt-2 text-muted">{POLICIES.reclean}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">End of lease</h2>
          <p className="mt-2 text-muted">{POLICIES.endOfLease} If cleaning items appear on your outgoing inspection, tell us within 24 hours with photos and we re-clean them at no charge, subject to those conditions.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Cancellations and rescheduling</h2>
          <p className="mt-2 text-muted">{POLICIES.cancellations} Rescheduling is subject to availability.</p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Aged care hourly work</h2>
          <p className="mt-2 text-muted">
            Only aged care / home care cleaning is charged hourly at $60.50 incl. GST ($55.00 ex GST), with a 2-hour
            minimum and 0.5-hour increments. Hours are agreed before the visit.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl text-olive">Service area</h2>
          <p className="mt-2 text-muted">
            {SITE.brand} is a service-area business covering Mittagong NSW 2575 and the published surrounding Southern
            Highlands suburbs. We do not publish a street address. Contact {SITE.email} or {SITE.phoneDisplay}.
          </p>
        </div>
      </section>
    </article>
  );
}
