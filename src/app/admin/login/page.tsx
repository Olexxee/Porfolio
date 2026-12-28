import Link from "next/link";
import { LoginButton } from "./login-button";
import { isAuthConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  const configured = isAuthConfigured();

  return (
    <main className="admin-login">
      <Link className="admin-back-link" href="/">← Back to portfolio</Link>
      <div className="admin-login-card">
        <p className="eyebrow">Private workspace</p>
        <h1>Portfolio admin</h1>
        <p className="admin-login-copy">
          Sign in with the authorized GitHub account to manage published projects and portfolio content.
        </p>
        {configured ? (
          <LoginButton />
        ) : (
          <div className="admin-setup-note" role="status">
            Admin sign-in is not configured yet. The GitHub OAuth application and server environment variables must be added before access is enabled.
          </div>
        )}
        <p className="admin-login-footnote">Single-owner access. Public registration is disabled.</p>
      </div>
    </main>
  );
}
