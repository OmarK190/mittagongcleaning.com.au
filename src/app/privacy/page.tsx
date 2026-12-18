import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Mittagong Cleaning collects and uses enquiry details, analytics and advertising click IDs.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="container-page max-w-3xl py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy" }]} />
      <h1 className="mt-6 font-display text-4xl text-olive">Privacy policy</h1>
      <p className="mt-4 text-muted">
        {SITE.brand} is a service-area cleaning business. We collect only what we need to quote and deliver a clean.
        ABN {SITE.abn}. Contact {SITE.email} or {SITE.phoneDisplay}.
      </p>
      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-muted">
        <section>
          <h2 className="font-display text-2xl text-olive">What we collect</h2>
          <p className="mt-2">
            Enquiry forms collect your name, Australian phone number, optional email, suburb, service, property size or
            service-specific detail, optional notes and preferred date. We also store attribution that you already
            provided to the browser: page URL, referrer, UTM parameters, and click IDs (gclid, gbraid, wbraid, fbclid),
            plus first-touch and last-touch channel labels.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-olive">How we use it</h2>
          <p className="mt-2">
            To return your quote, match a vetted cleaner, and understand which campaign or page led to the enquiry.
            Leads are forwarded to our operations system (KookaburraOS when configured, or a lead webhook). If no
            webhook is configured, the enquiry is written as structured logs in Google Cloud Logging so the form still
            works during setup.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-olive">Analytics and ads</h2>
          <p className="mt-2">
            If Google Analytics or Google Ads IDs are configured, those products may set cookies according to Google’s
            policies. We do not sell personal information.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-olive">Retention and access</h2>
          <p className="mt-2">
            Enquiry records are kept as long as needed to deliver the job and meet tax and complaint-handling
            obligations. Email {SITE.email} to ask what we hold or to request deletion where the law allows.
          </p>
        </section>
        <section>
          <h2 className="font-display text-2xl text-olive">Honeypot</h2>
          <p className="mt-2">
            Forms include a hidden company field. If it is filled, we treat the submission as automated and do not
            contact you.
          </p>
        </section>
      </div>
    </article>
  );
}
