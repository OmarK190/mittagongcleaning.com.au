import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/config/site";

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const url = absoluteUrl(input.path);
  const branded = input.title.includes(SITE.brand) ? input.title : `${input.title} | ${SITE.brand}`;
  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: branded,
      description: input.description,
      url,
      siteName: SITE.brand,
      locale: "en_AU",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: branded,
      description: input.description,
    },
  };
}
