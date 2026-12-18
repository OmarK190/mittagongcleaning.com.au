/**
 * Single source of brand, contact, domain, analytics and KookaburraOS settings.
 * Override with NEXT_PUBLIC_* env vars in Cloud Run / local .env.local.
 */

function env(name: string, fallback: string): string {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : fallback;
}

function optionalEnv(name: string): string | undefined {
  const value = process.env[name];
  return value && value.trim() ? value.trim() : undefined;
}

export const SITE = {
  brand: "Mittagong Cleaning",
  legalName: "Mittagong Cleaning",
  tagline: "Vetted cleaners for Mittagong and the Southern Highlands.",
  description:
    "House, deep, end of lease, aged care, window, Airbnb, carpet, oven, pressure washing and new-build cleaning across Mittagong NSW 2575 and surrounding Southern Highlands suburbs. Published prices, quote within 2 hours.",
  url: env("NEXT_PUBLIC_SITE_URL", "https://mittagongcleaning.com.au").replace(/\/$/, ""),
  service: "mittagongcleaning",
  locale: "en_AU",
  region: "NSW",
  country: "AU",
  /** Service-area business: never publish a street address. */
  streetAddress: null as string | null,
  locality: "Mittagong",
  postalCode: "2575",
  abn: env("NEXT_PUBLIC_ABN", "81 480 225 391"),
  phoneDisplay: env("NEXT_PUBLIC_PHONE", "1300 381 988"),
  phoneHref: `tel:${env("NEXT_PUBLIC_PHONE", "1300 381 988").replace(/\s+/g, "")}`,
  email: env("NEXT_PUBLIC_EMAIL", "sales@cleaneratdoor.com"),
  hoursDisplay: env("NEXT_PUBLIC_HOURS", "9:00 AM – 9:00 PM, Monday to Sunday"),
  hoursShort: "9:00 AM – 9:00 PM, seven days",
  openingHoursSpec: "Mo-Su 09:00-21:00",
  responsePromise: env(
    "NEXT_PUBLIC_RESPONSE_PROMISE",
    "Quote within 2 hours, 9:00 AM – 9:00 PM, seven days",
  ),
  trustLine: env(
    "NEXT_PUBLIC_TRUST_LINE",
    "Vetted, police-checked and public-liability insured cleaners",
  ),
  gaId: optionalEnv("NEXT_PUBLIC_GA_ID"),
  adsId: optionalEnv("NEXT_PUBLIC_ADS_ID"),
  kookaSiteKey: optionalEnv("NEXT_PUBLIC_KOOKA_SITE_KEY"),
  kookaSdkUrl: "https://app.kookaburraos.com/sdk/v2/kooka-unified.js",
  parentBrand: "Cleaner at Door",
  parentUrl: "https://cleaneratdoor.com",
} as const;

export type SiteConfig = typeof SITE;

export function absoluteUrl(path = "/"): string {
  const normalised = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${normalised === "/" ? "/" : normalised}`;
}

export function telDigits(): string {
  return SITE.phoneDisplay.replace(/\s+/g, "");
}
