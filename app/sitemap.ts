import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * Case studies are listed after the static pages and carry a higher priority
 * than /about and /resume, since they are the pages worth landing on.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "", priority: 1 },
    { path: "/work", priority: 0.9 },
    { path: "/about", priority: 0.6 },
    { path: "/resume", priority: 0.6 },
  ].map((p) => ({
    url: `${site.url}${p.path}`,
    changeFrequency: "monthly" as const,
    priority: p.priority,
  }));

  const caseStudies = getAllCaseStudies().map((cs) => ({
    url: `${site.url}/work/${cs.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...caseStudies];
}
