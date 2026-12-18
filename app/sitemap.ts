import type { MetadataRoute } from "next";
import { businessInfo } from "@/data/business";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/services", "/ambulance-types", "/contact", "/privacy-policy"];
  return routes.map((route) => ({
    url: `${businessInfo.website}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.85,
  }));
}
