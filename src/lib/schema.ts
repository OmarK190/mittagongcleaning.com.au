import { SITE, absoluteUrl } from "@/config/site";
import { SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";
import { formatAudFromCents, PROPERTY_SIZES, regularHouseCents } from "@/config/pricing";

export function jsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "CleaningService"],
    "@id": `${SITE.url}/#business`,
    name: SITE.brand,
    url: SITE.url,
    telephone: SITE.phoneHref.replace("tel:", ""),
    email: SITE.email,
    image: [absoluteUrl("/images/og-hero.jpg"), absoluteUrl("/images/hero-southern-highlands.webp")],
    priceRange: "$$",
    currenciesAccepted: "AUD",
    paymentAccepted: "Card, Klarna, Afterpay, Zip, Bank transfer",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "09:00",
      closes: "21:00",
    },
    areaServed: SUBURBS.map((suburb) => ({
      "@type": "City",
      name: suburb.name,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: "New South Wales",
      },
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      postalCode: SITE.postalCode,
      addressCountry: SITE.country,
    },
    geo: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: -34.4506,
        longitude: 150.4458,
      },
      geoRadius: 28000,
    },
    identifier: {
      "@type": "PropertyValue",
      name: "ABN",
      value: SITE.abn,
    },
    description: SITE.description,
  };
}

export function serviceSchema(
  _slug: string,
  name: string,
  description: string,
  url: string,
  fromCents: number,
  imageSrc?: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    ...(imageSrc ? { image: absoluteUrl(imageSrc) } : {}),
    provider: { "@id": `${SITE.url}/#business` },
    areaServed: SUBURBS.map((suburb) => suburb.name),
    offers: {
      "@type": "Offer",
      priceCurrency: "AUD",
      price: (fromCents / 100).toFixed(2),
      url,
      availability: "https://schema.org/InStock",
    },
    serviceType: name,
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function allServicesOfferCatalog() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${SITE.brand} services`,
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.label,
        url: absoluteUrl(service.href),
      },
      priceCurrency: "AUD",
      price: (service.fromCents / 100).toFixed(2),
    })),
  };
}

export function pricingSummaryText(): string {
  const studio = PROPERTY_SIZES[0]!;
  const two = PROPERTY_SIZES[2]!;
  const three = PROPERTY_SIZES[3]!;
  return `Regular house cleaning starting prices incl. GST: studio ${formatAudFromCents(regularHouseCents(studio.endOfLeaseCents))}, 2 bedrooms ${formatAudFromCents(regularHouseCents(two.endOfLeaseCents))}, 3 bedrooms ${formatAudFromCents(regularHouseCents(three.endOfLeaseCents))}. End of lease and deep cleaning share starting prices from ${formatAudFromCents(studio.endOfLeaseCents)} for a studio.`;
}
