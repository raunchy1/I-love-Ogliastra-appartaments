import type { MetadataRoute } from "next";

import { apartments } from "@/data/site";

const siteUrl = "https://iloveogliastraapartments.it";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/chi-siamo",
    "/appartamenti",
    "/dove-siamo",
    "/dintorni",
    "/recensioni",
    "/contatti",
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const apartmentRoutes = apartments.map((apt) => ({
    url: `${siteUrl}/appartamenti/${apt.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...apartmentRoutes];
}
