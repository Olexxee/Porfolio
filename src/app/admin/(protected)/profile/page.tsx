import { ProfileEditor } from "@/components/admin/profile-editor";
import { getAdminProfile } from "@/modules/site-profile/profile.service";

export default async function AdminProfilePage() {
  const profile = await getAdminProfile();
  return (
    <div className="admin-content">
      <div className="admin-page-heading">
        <div>
          <p className="eyebrow">Content workspace</p>
          <h1>Profile</h1>
          <p>Update the public introduction, about section, contact details, and social links.</p>
        </div>
      </div>
      <ProfileEditor initial={profile} />
    </div>
  );
}
