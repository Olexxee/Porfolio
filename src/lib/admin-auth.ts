import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth, isAuthConfigured } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";

export async function requireAdmin() {
  if (!isAuthConfigured()) {
    redirect("/admin/login?setup=required");
  }

  const session = await getAuth().api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/admin/login");
  }

  const adminAccount = await getPrisma().account.findFirst({
    where: {
      userId: session.user.id,
      providerId: "github",
      accountId: process.env.ADMIN_GITHUB_ID as string,
    },
    select: { id: true },
  });

  if (!adminAccount) {
    redirect("/admin/login?error=unauthorized");
  }

  return session;
}
