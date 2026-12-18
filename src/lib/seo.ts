import type { Metadata } from "next";
import { SITE, absoluteUrl } from "@/config/site";
import { OG_IMAGE } from "@/config/images";

const ogImage = {
  url: OG_IMAGE.src,
  width: OG_IMAGE.width,
  height: OG_IMAGE.height,
  alt: OG_IMAGE.alt,
};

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
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: branded,
      description: input.description,
      images: [OG_IMAGE.src],
    },
  };
}
