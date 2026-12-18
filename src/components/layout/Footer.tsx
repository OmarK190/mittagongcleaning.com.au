import Link from "next/link";
import { SITE } from "@/config/site";
import { SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-olive text-cream">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-2xl">Mittagong Cleaning</p>
          <p className="mt-3 text-sm leading-relaxed text-sand">
            {SITE.trustLine}. Service-area business covering Mittagong NSW 2575 and surrounding Southern Highlands
            suburbs. No published street address.
          </p>
          <p className="mt-4 text-sm">
            ABN {SITE.abn}
            <br />
            <a className="underline" href={SITE.phoneHref}>
              {SITE.phoneDisplay}
            </a>
            <br />
            <a className="underline" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            <br />
            {SITE.hoursDisplay}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <Link href={service.href} className="hover:underline">
                  {service.shortLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold">Highlands suburbs</p>
          <ul className="mt-3 columns-2 gap-x-6 space-y-2 text-sm">
            {SUBURBS.map((suburb) => (
              <li key={suburb.slug} className="break-inside-avoid">
                <Link href={`/areas/${suburb.slug}`} className="hover:underline">
                  {suburb.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gold">Site</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/pricing" className="hover:underline">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/get-a-quote" className="hover:underline">
                Get a quote
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:underline">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/llms.txt" className="hover:underline">
                llms.txt
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-olive-mid">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-sand sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.brand}. Sister site of the Cleaner at Door network.</p>
          <p>{SITE.responsePromise}.</p>
        </div>
      </div>
    </footer>
  );
}
