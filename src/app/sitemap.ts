import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";
import { SERVICES } from "@/config/services";
import { SUBURBS } from "@/config/suburbs";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const staticRoutes = ["/", "/pricing", "/get-a-quote", "/services", "/areas", "/terms", "/privacy"];
  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE.url}${path === "/" ? "/" : path}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...SERVICES.map((service) => ({
      url: `${SITE.url}${service.href}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...SUBURBS.map((suburb) => ({
      url: `${SITE.url}/areas/${suburb.slug}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
