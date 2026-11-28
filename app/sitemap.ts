import type { MetadataRoute } from "next";

import { getAllDocs } from "@/lib/docs";
import { site } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_ROUTES = ["/", "/playground", "/showcase", "/comparisons"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const base = site.url.replace(/\/$/, "");

  const pages = STATIC_ROUTES.map((route) => ({
    url: route === "/" ? `${base}/` : `${base}${route}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
  }));

  const docs = getAllDocs().map((doc) => ({
    url: `${base}${doc.href}/`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...pages, ...docs];
}
