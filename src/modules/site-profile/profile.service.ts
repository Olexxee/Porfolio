import "server-only";
import { AppError } from "@/lib/app-error";
import { site } from "@/content/site";
import { getProfileRecord, saveProfileRecord } from "./profile.repository";
import type { ProfileInput } from "./profile.schema";
import type { ProfileAdminData } from "./profile.types";

export async function getAdminProfile(): Promise<ProfileAdminData> {
  const profile = await getProfileRecord();
  if (profile) return profile;
  return {
    displayName: site.name,
    roleTitle: site.role,
    headline: site.headline,
    introduction: site.introduction,
    aboutMarkdown: site.about,
    contactEmail: null,
    resumeUrl: null,
    socialLinks: [{ label: "GitHub", url: site.githubUrl, isVisible: true }],
  };
}

export async function updateAdminProfile(input: ProfileInput) {
  if (input.resumeUrl && !input.resumeUrl.startsWith("https://")) {
    throw new AppError(422, "INVALID_RESUME_URL", "Resume links must use HTTPS.");
  }
  return saveProfileRecord(input);
}
