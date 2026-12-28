# Olexxee — Engineering Portfolio

A backend-focused software engineering portfolio showcasing selected software projects, engineering decisions, and implementation evidence. It will include a private content-management area so portfolio data can be updated without editing source files.

> Current status: discovery and architecture definition. The replacement application has not been built yet.

## Product goals
- Communicate a clear backend-first, full-stack engineering profile.
- Present credible projects with verifiable implementation details.
- Explain engineering problems, architecture, trade-offs, and outcomes through case studies.
- Let the owner manage project content through a protected admin area.
- Keep the site fast, accessible, responsive, secure, and inexpensive to operate.

## Proposed technology direction
- Next.js App Router with React and TypeScript.
- PostgreSQL hosted on Neon.
- Prisma for database access and migrations.
- Zod for server-side input validation.
- A service layer separating content rules from route handlers and persistence.
- GitHub OAuth for a single-owner admin login, restricted to an explicit allowlist; no public registration.
- Vercel for application hosting and deployment.

This is one small full-stack application, not a separate frontend and independently deployed API. Public pages should read published content on the server. Admin mutations pass through authenticated server-side handlers/actions, validation, and service functions before persistence. Database credentials and OAuth secrets must never reach the browser.

## Content and project presentation
Each project supports a name, slug, summary, category, status, case-study content, technologies, screenshots, verified live application URL, public source repository URL where appropriate, featured ordering, and publication state.

A Vercel deployment is an inspection link, not proof that every workflow is complete. Distinguish the live demo, source repository, and written case study. Do not publish broken, private, unstable, or misleading demo links.

## Information architecture
1. Hero — role positioning, concise value proposition, primary calls to action.
2. Selected work — curated projects with status, contribution, technologies, and verified links.
3. Engineering approach — how problems are investigated, systems are designed, and changes are delivered.
4. Technical strengths — skills supported by actual project evidence.
5. About — concise professional background and working approach.
6. Contact — verified professional contact channels.

Each selected project gets a dedicated case study. The protected admin area manages portfolio content and is not a public-facing product feature.

## Engineering principles
- Do not claim features, metrics, users, production readiness, or outcomes without evidence.
- Distinguish implemented, in-progress, planned, and experimental work.
- Prefer semantic HTML, accessible interactions, responsive layouts, and performance-conscious assets.
- Keep content separate from presentation.
- Keep public reads simple and cacheable; protect all writes behind authentication and authorization.
- Validate admin input on the server; never trust client-side validation alone.
- Keep secrets server-only and avoid public registration.
- Document decisions and phase completion in docs/.
- Work on reviewable branches; do not replace the default-branch site until the replacement is reviewed and verified.

## Documentation
- [Information architecture and content model](docs/architecture/information-architecture.md)
- [Editorial engineering visual direction](docs/design/visual-direction.md)
- [Project evidence and deployment inventory](docs/content/project-evidence-inventory.md)
- [Delivery roadmap](docs/roadmap.md)

## Development
The application toolchain has not yet been initialized. Setup, environment variables, database migrations, and deployment instructions will be added with the application foundation.
