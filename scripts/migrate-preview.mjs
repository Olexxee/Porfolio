import { spawnSync } from "node:child_process";

const isPortfolioPreview =
  process.env.VERCEL_ENV === "preview" &&
  process.env.VERCEL_GIT_COMMIT_REF === "chore/portfolio-foundation";

if (!isPortfolioPreview) {
  process.stdout.write("Skipping preview-only database migration and seed.\n");
  process.exit(0);
}

if (!process.env.DIRECT_URL || !process.env.DATABASE_URL) {
  throw new Error("DIRECT_URL and DATABASE_URL are required for preview migrations.");
}

const migration = spawnSync("npx", ["prisma", "migrate", "deploy"], {
  stdio: "inherit",
  env: process.env,
});

if (migration.error) throw migration.error;
if (migration.status !== 0) process.exit(migration.status ?? 1);

const seed = spawnSync("npx", ["tsx", "prisma/seed-preview.ts"], {
  stdio: "inherit",
  env: process.env,
});

if (seed.error) throw seed.error;
process.exit(seed.status ?? 1);
