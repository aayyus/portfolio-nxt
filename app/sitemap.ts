import type { MetadataRoute } from "next";
import { getPublishedGuides } from "@/lib/guides";
import { site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = await getPublishedGuides();
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/shopify-app-developer`, changeFrequency: "monthly", priority: 0.9 },
    ...(guides.length
      ? [{ url: `${site.url}/guides`, changeFrequency: "weekly" as const, priority: 0.7 }]
      : []),
    ...guides.map((g) => ({
      url: `${site.url}/guides/${g.slug}`,
      lastModified: new Date(g.updated ?? g.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
