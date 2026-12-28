import { z } from "zod";

const httpUrl = z
  .string()
  .trim()
  .url()
  .refine((value) => {
    try {
      const protocol = new URL(value).protocol;
      return protocol === "https:" || protocol === "http:";
    } catch {
      return false;
    }
  }, "Only HTTP and HTTPS URLs are allowed.");

const sectionSchema = z.object({
  heading: z.string().trim().min(2).max(180),
  bodyMarkdown: z.string().trim().min(10).max(20000),
});

const linkSchema = z.object({
  label: z.string().trim().min(2).max(80),
  url: httpUrl,
  kind: z.enum(["DEPLOYMENT", "SOURCE", "DOCUMENTATION", "EXTERNAL"]),
});

const mediaSchema = z.object({
  url: httpUrl,
  altText: z.string().trim().min(3).max(240),
  caption: z.string().trim().max(240).optional(),
  kind: z.enum(["IMAGE", "VIDEO", "DIAGRAM"]).default("IMAGE"),
});

export const projectInputSchema = z
  .object({
    title: z.string().trim().min(2).max(160),
    slug: z.string().trim().max(180).optional(),
    summary: z.string().trim().min(20).max(320),
    overview: z.string().trim().min(20).max(20000),
    currentLimitations: z.string().trim().max(6000).optional(),
    category: z.string().trim().min(2).max(120),
    role: z.string().trim().max(160).optional(),
    status: z.enum(["IN_PROGRESS", "EXPERIMENTAL", "COMPLETED", "PLANNED"]),
    featured: z.boolean().default(false),
    sortOrder: z.number().int().min(0).max(9999).default(0),
    isPublished: z.boolean().default(false),
    technologies: z.array(z.string().trim().min(1).max(80)).max(20).default([]),
    sections: z.array(sectionSchema).min(1).max(16),
    links: z.array(linkSchema).max(12).default([]),
    media: z.array(mediaSchema).max(20).default([]),
  })
  .strict();

export type ProjectInput = z.infer<typeof projectInputSchema>;
