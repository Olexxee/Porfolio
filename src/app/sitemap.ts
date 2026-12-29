import type { MetadataRoute } from "next";
import { getPublishedPortfolioProjects } from "@/modules/projects/project.service";

export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://porfolio-ochre-iota.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getPublishedPortfolioProjects();
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: siteUrl + "/work/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
