import type { EstimatorService } from "./pricing";

export type PhotoAspect = "16/9" | "4/3";

export type SitePhoto = {
  src: string;
  width: number;
  height: number;
  aspect: PhotoAspect;
  alt: string;
};

/** Homepage hero LCP image. Native 1600×900 WebP (16:9). */
export const HERO_PHOTO: SitePhoto = {
  src: "/images/hero-southern-highlands.webp",
  width: 1600,
  height: 900,
  aspect: "16/9",
  alt: "Sunlit Southern Highlands sandstone and timber living room and kitchen overlooking pine trees",
};

/** Open Graph / Twitter card. 1200×630 JPEG — crawlers prefer JPEG over WebP. */
export const OG_IMAGE = {
  src: "/images/og-hero.jpg",
  width: 1200,
  height: 630,
  alt: HERO_PHOTO.alt,
};

const SIZE_4_3 = { width: 1024, height: 768, aspect: "4/3" as const };

/** Areas index and suburb-page banner. Native 1024×768 WebP (4:3). */
export const AREAS_BANNER: SitePhoto = {
  src: "/images/service-windows-exterior.webp",
  ...SIZE_4_3,
  alt: "Sandstone terrace, timber French doors and pine trees on a Southern Highlands property we clean",
};

export const SERVICE_PHOTOS: Record<EstimatorService, SitePhoto> = {
  "house-cleaning": {
    src: "/images/service-house-cleaning.webp",
    ...SIZE_4_3,
    alt: "Bright Southern Highlands living and dining room after regular house cleaning in Mittagong",
  },
  "deep-cleaning": {
    src: "/images/service-deep-cleaning.webp",
    ...SIZE_4_3,
    alt: "Marble shower, glass screen and freestanding bath after a deep clean in a Southern Highlands bathroom",
  },
  "end-of-lease-cleaning": {
    src: "/images/service-end-of-lease.webp",
    ...SIZE_4_3,
    alt: "Vacant tiled kitchen and living area after end of lease cleaning in the Southern Highlands",
  },
  "aged-care-cleaning": {
    src: "/images/service-aged-care.webp",
    ...SIZE_4_3,
    alt: "Sunlit armchair, side table and garden window in a Southern Highlands home suited to aged care cleaning",
  },
  "window-cleaning": {
    src: "/images/service-windows-exterior.webp",
    ...SIZE_4_3,
    alt: "Timber French doors and window panes on a sandstone Southern Highlands home ready for window cleaning",
  },
  "airbnb-cleaning": {
    src: "/images/service-airbnb.webp",
    ...SIZE_4_3,
    alt: "Guest-ready Southern Highlands bedroom with fresh linen after an Airbnb turnover clean",
  },
  "carpet-steam-cleaning": {
    src: "/images/service-carpet-steam.webp",
    ...SIZE_4_3,
    alt: "Steam-cleaned cream carpet in a Southern Highlands bedroom in Mittagong",
  },
  "oven-cleaning": {
    src: "/images/service-kitchen-oven.webp",
    ...SIZE_4_3,
    alt: "Built-in oven and induction cooktop in a Southern Highlands kitchen ready for two-stage oven cleaning",
  },
  "pressure-washing": {
    src: "/images/service-pressure-washing.webp",
    ...SIZE_4_3,
    alt: "Sandstone driveway and path at a Southern Highlands estate typical of a pressure-washing job",
  },
  "new-build-cleaning": {
    src: "/images/service-new-build.webp",
    ...SIZE_4_3,
    alt: "Newly finished kitchen and timber-floored living area ready for a new-build handover clean",
  },
};

export const ALL_PUBLIC_IMAGES = [
  HERO_PHOTO.src,
  OG_IMAGE.src,
  ...Object.values(SERVICE_PHOTOS).map((photo) => photo.src),
] as const;
