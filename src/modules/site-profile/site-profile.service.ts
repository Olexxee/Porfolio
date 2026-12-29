import "server-only";
import { cache } from "react";
import { getPrisma } from "@/lib/prisma";
import { site } from "@/content/site";

export const getPublicSiteProfile = cache(async () => {
  const prisma = getPrisma();
  const [profile, socialLinks] = await Promise.all([
    prisma.siteProfile.findUnique({ where: { id: "primary" } }),
    prisma.socialLink.findMany({
      where: { isVisible: true },
      orderBy: { sortOrder: "asc" },
    }),
  ]);

  const publicSocialLinks = socialLinks.length
    ? socialLinks.map((link) => ({ label: link.label, url: link.url }))
    : [{ label: "GitHub", url: site.githubUrl }];

  const githubUrl =
    publicSocialLinks.find((link) => link.label.toLocaleLowerCase() === "github")?.url ??
    site.githubUrl;

  if (!profile) {
    return {
      displayName: site.name,
      roleTitle: site.role,
      headline: site.headline,
      introduction: site.introduction,
      aboutMarkdown: site.about,
      contactEmail: null,
      resumeUrl: null,
      githubUrl,
      socialLinks: publicSocialLinks,
    };
  }

  return {
    displayName: profile.displayName,
    roleTitle: profile.roleTitle,
    headline: profile.headline,
    introduction: profile.introduction,
    aboutMarkdown: profile.aboutMarkdown,
    contactEmail: profile.contactEmail,
    resumeUrl: profile.resumeUrl,
    githubUrl,
    socialLinks: publicSocialLinks,
  };
});
