import Image from "next/image";
import type { SitePhoto } from "@/config/images";

type SiteImageProps = {
  photo: SitePhoto;
  sizes: string;
  /** Homepage hero LCP only — do not set on below-the-fold photos. */
  priority?: boolean;
  className?: string;
  radiusClass?: string;
};

export function SiteImage({
  photo,
  sizes,
  priority = false,
  className = "",
  radiusClass = "rounded-2xl",
}: SiteImageProps) {
  const aspectClass = photo.aspect === "16/9" ? "aspect-[16/9]" : "aspect-[4/3]";
  return (
    <div className={`relative overflow-hidden ${aspectClass} ${radiusClass} ${className}`.trim()}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        unoptimized
        decoding="async"
        className="object-cover object-center"
        {...(priority
          ? { priority: true, fetchPriority: "high" as const }
          : { loading: "lazy" as const })}
      />
    </div>
  );
}
