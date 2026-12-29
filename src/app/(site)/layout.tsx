import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicSiteProfile } from "@/modules/site-profile/site-profile.service";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getPublicSiteProfile();
  const title = profile.displayName + " — " + profile.roleTitle;
  return {
    title: { default: title, template: "%s — " + profile.displayName },
    description: profile.introduction,
    openGraph: {
      type: "website",
      title,
      description: profile.introduction,
      siteName: profile.displayName,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: profile.introduction,
    },
  };
}

export default async function PublicSiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await getPublicSiteProfile();
  return (
    <div className="site-frame">
      <SiteHeader name={profile.displayName} />
      {children}
      <SiteFooter socialLinks={profile.socialLinks} name={profile.displayName} />
    </div>
  );
}
