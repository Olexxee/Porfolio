import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AppError } from "@/lib/app-error";
import { getAuth, isAuthConfigured } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export async function getAdminSession() {
  if (!isAuthConfigured()) return null;

  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session) return null;

  const adminAccount = await getPrisma().account.findFirst({
    where: {
      userId: session.user.id,
      providerId: "github",
      accountId: process.env.ADMIN_GITHUB_ID as string,
    },
    select: { id: true },
  });

  return adminAccount ? session : null;
}

export async function requireAdmin() {
  if (!isAuthConfigured()) {
    redirect("/admin/login?setup=required");
  }

  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}

export async function requireAdminApi() {
  if (!isAuthConfigured()) {
    throw new AppError(
      503,
      "AUTH_NOT_CONFIGURED",
      "Admin authentication has not been configured.",
    );
  }

  const session = await getAdminSession();
  if (!session) {
    throw new AppError(401, "UNAUTHORIZED", "A valid owner session is required.");
  }

  return session;
}
