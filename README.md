# Olexxee — Engineering Portfolio

A backend-focused software engineering portfolio with evidence-led project case studies and a private owner-only content-management area.

## Technology
- Next.js App Router, React, and TypeScript
- Tailwind CSS 4 with a project-specific design system
- PostgreSQL on Neon
- Prisma ORM
- Better Auth with GitHub OAuth and a single-owner identity allowlist
- Vercel for application hosting and deployment

The public site and CMS are one application. Public pages read published project content; admin mutations are authenticated, validated on the server, and handled through service and persistence layers. There is no separate Express API.

## Product and architecture documentation
- [Information architecture](docs/architecture/information-architecture.md)
- [Editorial engineering visual direction](docs/design/visual-direction.md)
- [Project evidence and deployment inventory](docs/content/project-evidence-inventory.md)
- [Delivery roadmap](docs/roadmap.md)

## Local development
Requirements: Node.js 24 or newer (below 27) and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

The initial public UI uses a reviewed provisional project-content module. The database schema and protected CMS are being implemented in the next phase; do not treat the admin foundation as complete.

## Quality checks
```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment
The Vercel project is connected to this repository. Preview deployments are protected by Vercel Authentication. Production environment variables and the public domain will be finalized after the CMS, authentication, and database migrations are verified.

## Content integrity
A deployment URL, source repository, and case study are distinct evidence channels. A working frontend does not prove that every backend workflow is complete. Public copy must reflect verified source, tests, deployment access, and the author's actual contribution.
