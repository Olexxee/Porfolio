import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { getPrisma } from "@/lib/prisma";

let authInstance: ReturnType<typeof betterAuth> | undefined;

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

export function getAuth(): ReturnType<typeof betterAuth> {
  if (!isAuthConfigured()) {
    throw new Error("Admin authentication is not configured.");
  }

  if (!authInstance) {
    authInstance = betterAuth({
      appName: "Olexxee Portfolio",
      baseURL: process.env.BETTER_AUTH_URL,
      secret: process.env.BETTER_AUTH_SECRET,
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
            source.oauth?.providerId !== "github" ||
            !allowedId ||
            String(githubId ?? "") !== allowedId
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

  return authInstance;
}
