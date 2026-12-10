import type { MetadataRoute } from "next";
import { canonical, navLinks } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return navLinks.map((link, index) => ({
    url: canonical(link.href),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
