# Olexxee — Engineering Portfolio

A backend-focused engineering portfolio with evidence-led case studies and a private owner-only content-management area.

## Technology
- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 and a project-specific design system
- PostgreSQL on Neon with separate preview and production branches
- Prisma ORM 7 with the Neon serverless driver adapter
- Better Auth with GitHub OAuth and a single-owner identity allowlist
- Vercel for application hosting and deployment

The public site and CMS are one application. Public pages read published database content. Admin mutations are authenticated, validated on the server, and handled through controller, service, and persistence layers. There is no separate Express API.

## Product and architecture documentation
- [Information architecture](docs/architecture/information-architecture.md)
- [Content management architecture](docs/architecture/content-management.md)
- [Editorial engineering visual direction](docs/design/visual-direction.md)
- [Project evidence and deployment inventory](docs/content/project-evidence-inventory.md)
- [Delivery roadmap](docs/roadmap.md)

## Local development
Requirements: Node.js 24.x and npm.

Install dependencies with npm install, copy .env.example to .env, then run npm run dev. Open http://localhost:3000.

Set DATABASE_URL to the Neon pooled runtime connection and DIRECT_URL to the direct connection used by Prisma CLI. Keep all secrets in environment variables; never commit .env files.

## Database
- Prisma schema: prisma/schema.prisma
- Prisma 7 CLI config: prisma7.config.ts
- Create a development migration with npm run db:migrate:dev.
- Apply committed migrations with npm run db:migrate:deploy.
- Generate the client with npm run db:generate.

The Vercel preview build applies pending migrations and seeds provisional portfolio content only on the isolated Neon preview branch. Production migrations use a separate reviewed release step.

## Content management
- /admin — dashboard
- /admin/projects — create and manage project case studies
- /admin/profile — edit public profile, about, contact, resume, and social links

Project records support ordered case-study sections, technologies, source/deployment/documentation links, media URLs, status, featured ordering, draft/published state, and current limitations. Media upload is not yet implemented; the current editor accepts URLs.

## Authentication
The admin area uses GitHub OAuth. Only the GitHub account whose immutable numeric ID matches ADMIN_GITHUB_ID is permitted. Email/password login and public registration are disabled.

Required server environment variables: BETTER_AUTH_URL, BETTER_AUTH_SECRET, GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET, ADMIN_GITHUB_ID, DATABASE_URL, and DIRECT_URL.

The GitHub OAuth callback is /api/auth/callback/github. Configure the OAuth application with the exact deployed origin before enabling sign-in. The authentication code is present, but OAuth credentials and end-to-end login verification remain pending.

## Quality checks
Run npm run lint, npm run typecheck, npm test, and npm run build.

## Deployment
The Vercel project is connected to this repository. Preview deployments are protected by Vercel Authentication. The production database and public domain will be enabled after the CMS, authentication, and migrations are verified.

## Content integrity
A deployment URL, source repository, and case study are distinct evidence channels. A working frontend does not prove that every backend workflow is complete. Public copy must reflect verified source, tests, deployment access, and the author's actual contribution.
