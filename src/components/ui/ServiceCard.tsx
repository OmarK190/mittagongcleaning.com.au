import Link from "next/link";
import type { ServiceConfig } from "@/config/services";
import { SERVICE_PHOTOS } from "@/config/images";
import { SiteImage } from "@/components/ui/SiteImage";

export function ServiceCard({
  service,
  titleAs: Title = "h3",
}: {
  service: ServiceConfig;
  titleAs?: "h2" | "h3";
}) {
  const photo = SERVICE_PHOTOS[service.slug];
  return (
    <Link
      href={service.href}
      className="card overflow-hidden p-0 no-underline transition hover:-translate-y-0.5 hover:border-parade"
    >
      <SiteImage
        photo={photo}
        sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 50vw, 360px"
        radiusClass="rounded-none"
      />
      <div className="p-5">
        <p className="text-sm font-semibold text-parade">{service.fromLabel}</p>
        <Title className="mt-2 font-display text-2xl text-olive">{service.label}</Title>
        <p className="mt-2 text-sm leading-relaxed text-muted">{service.summary}</p>
        <p className="mt-4 text-sm font-semibold text-parade">Choose →</p>
      </div>
    </Link>
  );
}
