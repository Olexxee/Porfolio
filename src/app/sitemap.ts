import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://porfolio-ochre-iota.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((project) => ({
      url: siteUrl + "/work/" + project.slug,
      changeFrequency: "monthly" as const,
      priority: 0.7
    }))
  ];
}
