import Link from "next/link";
import { requireAdmin } from "@/lib/admin-auth";
import { SignOutButton } from "@/components/admin/sign-out-button";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await requireAdmin();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-wordmark" href="/admin">Olexxee <span>/ CMS</span></Link>
        <p className="admin-sidebar-label">Workspace</p>
        <nav aria-label="Admin navigation" className="admin-navigation">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/projects">Projects</Link>
          <Link href="/admin/profile">Profile</Link>
        </nav>
        <div className="admin-account">
          <span>{session.user.name ?? "Authorized owner"}</span>
          <span>{session.user.email}</span>
        </div>
        <Link className="admin-exit-link" href="/">View public portfolio ↗</Link>
        <SignOutButton />
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}
