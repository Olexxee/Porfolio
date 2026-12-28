export type ProfileSocialLink = {
  id?: string;
  label: string;
  url: string;
  isVisible: boolean;
  sortOrder?: number;
};

export type ProfileAdminData = {
  displayName: string;
  roleTitle: string;
  headline: string;
  introduction: string;
  aboutMarkdown: string;
  contactEmail: string | null;
  resumeUrl: string | null;
  socialLinks: ProfileSocialLink[];
};
