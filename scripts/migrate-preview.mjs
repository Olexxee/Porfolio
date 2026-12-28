import { spawnSync } from "node:child_process";

const isPortfolioPreview =
  process.env.VERCEL_ENV === "preview" &&
  process.env.VERCEL_GIT_COMMIT_REF === "chore/portfolio-foundation";

if (!isPortfolioPreview) {
  process.stdout.write("Skipping preview-only database migration.\n");
  process.exit(0);
}

if (!process.env.DIRECT_URL) {
  throw new Error("DIRECT_URL is required for preview database migrations.");
}

const result = spawnSync("npx", ["prisma", "migrate", "deploy"], {
  stdio: "inherit",
  env: process.env,
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
