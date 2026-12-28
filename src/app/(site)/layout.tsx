import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublicSiteProfile } from "@/modules/site-profile/site-profile.service";

export const dynamic = "force-dynamic";

export default async function PublicSiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const profile = await getPublicSiteProfile();

  return (
    <div className="site-frame">
      <SiteHeader name={profile.displayName} />
      {children}
      <SiteFooter githubUrl={profile.githubUrl} name={profile.displayName} />
    </div>
  );
}
