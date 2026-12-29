import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { getPrisma } from "@/lib/prisma";
import { isAuthorizedGithubAdmin } from "@/lib/auth-policy";

export function isAuthConfigured(): boolean {
  return Boolean(
    process.env.BETTER_AUTH_SECRET &&
      process.env.BETTER_AUTH_URL &&
      process.env.GITHUB_CLIENT_ID &&
      process.env.GITHUB_CLIENT_SECRET &&
      process.env.ADMIN_GITHUB_ID &&
      process.env.DATABASE_URL,
  );
}

function createAuthInstance() {
  return betterAuth({
    appName: "Olexxee Portfolio",
    baseURL: process.env.BETTER_AUTH_URL as string,
    secret: process.env.BETTER_AUTH_SECRET as string,
    trustedOrigins: [
      process.env.BETTER_AUTH_URL as string,
      "http://localhost:3000",
    ],
    database: prismaAdapter(getPrisma(), {
      provider: "postgresql",
    }),
    socialProviders: {
      github: {
        clientId: process.env.GITHUB_CLIENT_ID as string,
        clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        scope: ["read:user", "user:email"],
        requireEmailVerification: true,
      },
    },
    emailAndPassword: {
      enabled: false,
    },
    account: {
      accountLinking: {
        enabled: false,
      },
    },
    user: {
      validateUserInfo: ({ source }) => {
        const githubId = source.oauth?.profile?.id;
        const allowedId = process.env.ADMIN_GITHUB_ID;

        if (
          !isAuthorizedGithubAdmin(
            source.oauth?.providerId,
            githubId,
            allowedId,
          )
        ) {
          return {
            error: "admin_only",
            errorDescription:
              "This GitHub account is not authorized to manage this portfolio.",
          };
        }
      },
    },
    advanced: {
      database: {
        joins: true,
      },
    },
    plugins: [nextCookies()],
  });
}

type AuthInstance = ReturnType<typeof createAuthInstance>;
let authInstance: AuthInstance | undefined;

export function getAuth(): AuthInstance {
  if (!isAuthConfigured()) {
    throw new Error("Admin authentication is not configured.");
  }

  authInstance ??= createAuthInstance();
  return authInstance;
}
