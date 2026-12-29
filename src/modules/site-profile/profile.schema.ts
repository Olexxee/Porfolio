import { z } from "zod";

const httpUrl = z.string().trim().url().refine((value) => {
  try {
    const protocol = new URL(value).protocol;
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}, "Only HTTP and HTTPS URLs are allowed.");

export const profileInputSchema = z.object({
  displayName: z.string().trim().min(2).max(120),
  roleTitle: z.string().trim().min(2).max(120),
  headline: z.string().trim().min(10).max(220),
  introduction: z.string().trim().min(20).max(4000),
  aboutMarkdown: z.string().trim().min(20).max(12000),
  contactEmail: z.string().trim().email().max(254).or(z.literal("")),
  resumeUrl: httpUrl.or(z.literal("")),
  socialLinks: z.array(z.object({
    label: z.string().trim().min(2).max(80),
    url: httpUrl,
    isVisible: z.boolean(),
  })).max(12),
}).strict().superRefine((value, context) => {
  const labels = value.socialLinks.map((item) => item.label.toLocaleLowerCase());
  if (new Set(labels).size !== labels.length) {
    context.addIssue({ code: "custom", path: ["socialLinks"], message: "Social link labels must be unique." });
  }
});

export type ProfileInput = z.infer<typeof profileInputSchema>;
