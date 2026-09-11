import type { MetadataRoute } from "next";

import { collectSitemapRoutes } from "@/lib/sitemap/routes";
import { BASE_URL } from "@/lib/seo/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = await collectSitemapRoutes();

  return routes.map((route) => ({
    url: `${BASE_URL}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.split("/").length <= 2 ? 0.8 : 0.7,
  }));
}
