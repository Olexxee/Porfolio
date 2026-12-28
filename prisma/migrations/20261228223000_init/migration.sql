CREATE TYPE "ProjectStatus" AS ENUM ('IN_PROGRESS', 'EXPERIMENTAL', 'COMPLETED', 'PLANNED');
CREATE TYPE "ProjectLinkKind" AS ENUM ('DEPLOYMENT', 'SOURCE', 'DOCUMENTATION', 'EXTERNAL');
CREATE TYPE "ProjectMediaKind" AS ENUM ('IMAGE', 'VIDEO', 'DIAGRAM');

CREATE TABLE "projects" (
  "id" TEXT NOT NULL,
  "title" VARCHAR(160) NOT NULL,
  "slug" VARCHAR(180) NOT NULL,
  "summary" VARCHAR(320) NOT NULL,
  "overview" TEXT NOT NULL,
  "category" VARCHAR(120) NOT NULL,
  "role" VARCHAR(160),
  "status" "ProjectStatus" NOT NULL DEFAULT 'IN_PROGRESS',
  "featured" BOOLEAN NOT NULL DEFAULT false,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isPublished" BOOLEAN NOT NULL DEFAULT false,
  "publishedAt" TIMESTAMP(3),
  "archivedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "project_sections" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "heading" VARCHAR(180) NOT NULL,
  "bodyMarkdown" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "project_sections_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "technologies" (
  "id" TEXT NOT NULL,
  "name" VARCHAR(80) NOT NULL,
  "slug" VARCHAR(100) NOT NULL,
  CONSTRAINT "technologies_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "project_technologies" (
  "projectId" TEXT NOT NULL,
  "technologyId" TEXT NOT NULL,
  CONSTRAINT "project_technologies_pkey" PRIMARY KEY ("projectId", "technologyId")
);

CREATE TABLE "project_links" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "label" VARCHAR(80) NOT NULL,
  "url" TEXT NOT NULL,
  "kind" "ProjectLinkKind" NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "project_links_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "project_media" (
  "id" TEXT NOT NULL,
  "projectId" TEXT NOT NULL,
  "url" TEXT NOT NULL,
  "altText" VARCHAR(240) NOT NULL,
  "caption" VARCHAR(240),
  "kind" "ProjectMediaKind" NOT NULL DEFAULT 'IMAGE',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  CONSTRAINT "project_media_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "site_profile" (
  "id" VARCHAR(80) NOT NULL DEFAULT 'primary',
  "displayName" VARCHAR(120) NOT NULL,
  "roleTitle" VARCHAR(120) NOT NULL,
  "headline" VARCHAR(220) NOT NULL,
  "introduction" TEXT NOT NULL,
  "aboutMarkdown" TEXT NOT NULL,
  "contactEmail" VARCHAR(254),
  "resumeUrl" TEXT,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "site_profile_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "social_links" (
  "id" TEXT NOT NULL,
  "label" VARCHAR(80) NOT NULL,
  "url" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "isVisible" BOOLEAN NOT NULL DEFAULT true,
  CONSTRAINT "social_links_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "user" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "emailVerified" BOOLEAN NOT NULL DEFAULT false,
  "image" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "session" (
  "id" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "token" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  "ipAddress" VARCHAR(64),
  "userAgent" TEXT,
  "userId" TEXT NOT NULL,
  CONSTRAINT "session_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "account" (
  "id" TEXT NOT NULL,
  "accountId" VARCHAR(191) NOT NULL,
  "providerId" VARCHAR(64) NOT NULL,
  "userId" TEXT NOT NULL,
  "accessToken" TEXT,
  "refreshToken" TEXT,
  "idToken" TEXT,
  "accessTokenExpiresAt" TIMESTAMP(3),
  "refreshTokenExpiresAt" TIMESTAMP(3),
  "scope" TEXT,
  "password" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "account_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "verification" (
  "id" TEXT NOT NULL,
  "identifier" VARCHAR(254) NOT NULL,
  "value" TEXT NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "verification_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "projects_slug_key" ON "projects"("slug");
CREATE INDEX "projects_isPublished_archivedAt_featured_sortOrder_idx" ON "projects"("isPublished", "archivedAt", "featured", "sortOrder");
CREATE INDEX "project_sections_projectId_sortOrder_idx" ON "project_sections"("projectId", "sortOrder");
CREATE UNIQUE INDEX "technologies_name_key" ON "technologies"("name");
CREATE UNIQUE INDEX "technologies_slug_key" ON "technologies"("slug");
CREATE INDEX "project_links_projectId_sortOrder_idx" ON "project_links"("projectId", "sortOrder");
CREATE INDEX "project_media_projectId_sortOrder_idx" ON "project_media"("projectId", "sortOrder");
CREATE INDEX "social_links_isVisible_sortOrder_idx" ON "social_links"("isVisible", "sortOrder");
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");
CREATE UNIQUE INDEX "session_token_key" ON "session"("token");
CREATE INDEX "session_userId_idx" ON "session"("userId");
CREATE INDEX "account_userId_idx" ON "account"("userId");
CREATE UNIQUE INDEX "account_providerId_accountId_key" ON "account"("providerId", "accountId");
CREATE INDEX "verification_identifier_idx" ON "verification"("identifier");

ALTER TABLE "project_sections" ADD CONSTRAINT "project_sections_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_technologies" ADD CONSTRAINT "project_technologies_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_technologies" ADD CONSTRAINT "project_technologies_technologyId_fkey"
  FOREIGN KEY ("technologyId") REFERENCES "technologies"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_links" ADD CONSTRAINT "project_links_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "project_media" ADD CONSTRAINT "project_media_projectId_fkey"
  FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "session" ADD CONSTRAINT "session_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "account" ADD CONSTRAINT "account_userId_fkey"
  FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
