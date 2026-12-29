import "server-only";
import { getPrisma } from "@/lib/prisma";
import type { ProfileAdminData, ProfileSocialLink } from "./profile.types";
import type { ProfileInput } from "./profile.schema";

export async function getProfileRecord(): Promise<ProfileAdminData | null> {
  const prisma = getPrisma();
  const [profile, socialLinks] = await Promise.all([
    prisma.siteProfile.findUnique({ where: { id: "primary" } }),
    prisma.socialLink.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!profile) return null;

  return {
    displayName: profile.displayName,
    roleTitle: profile.roleTitle,
    headline: profile.headline,
    introduction: profile.introduction,
    aboutMarkdown: profile.aboutMarkdown,
    contactEmail: profile.contactEmail,
    resumeUrl: profile.resumeUrl,
    socialLinks: socialLinks.map((link): ProfileSocialLink => ({
      id: link.id,
      label: link.label,
      url: link.url,
      isVisible: link.isVisible,
      sortOrder: link.sortOrder,
    })),
  };
}

export async function saveProfileRecord(input: ProfileInput): Promise<ProfileAdminData> {
  const prisma = getPrisma();
  return prisma.$transaction(async (tx) => {
    const profile = await tx.siteProfile.upsert({
      where: { id: "primary" },
      create: {
        id: "primary",
        displayName: input.displayName,
        roleTitle: input.roleTitle,
        headline: input.headline,
        introduction: input.introduction,
        aboutMarkdown: input.aboutMarkdown,
        contactEmail: input.contactEmail || null,
        resumeUrl: input.resumeUrl || null,
      },
      update: {
        displayName: input.displayName,
        roleTitle: input.roleTitle,
        headline: input.headline,
        introduction: input.introduction,
        aboutMarkdown: input.aboutMarkdown,
        contactEmail: input.contactEmail || null,
        resumeUrl: input.resumeUrl || null,
      },
    });

    await tx.socialLink.deleteMany({});
    const savedLinks: ProfileSocialLink[] = [];
    for (const [index, link] of input.socialLinks.entries()) {
      const saved = await tx.socialLink.create({
        data: { label: link.label, url: link.url, isVisible: link.isVisible, sortOrder: index },
      });
      savedLinks.push({
        id: saved.id,
        label: saved.label,
        url: saved.url,
        isVisible: saved.isVisible,
        sortOrder: saved.sortOrder,
      });
    }

    return {
      displayName: profile.displayName,
      roleTitle: profile.roleTitle,
      headline: profile.headline,
      introduction: profile.introduction,
      aboutMarkdown: profile.aboutMarkdown,
      contactEmail: profile.contactEmail,
      resumeUrl: profile.resumeUrl,
      socialLinks: savedLinks,
    };
  });
}
