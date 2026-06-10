import type { MetadataRoute } from "next";
import { properties } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sarhadrealestate.af";
  const lastModified = new Date();

  const staticRoutes = [
    { url: base, priority: 1.0 },
    { url: `${base}/properties`, priority: 0.9 },
    { url: `${base}/about`, priority: 0.8 },
    { url: `${base}/contact`, priority: 0.8 },
  ];

  const propertyRoutes = properties.map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified,
    priority: 0.7,
  }));

  return [...staticRoutes, ...propertyRoutes].map((r) => ({ ...r, lastModified }));
}
