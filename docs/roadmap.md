# Portfolio Delivery Roadmap

## Phase 0 — Discovery and information architecture
- [x] Inspect the existing repository and legacy implementation.
- [x] Establish backend-focused professional positioning.
- [x] Define the main page hierarchy and case-study content model.
- [x] Perform an initial source and Vercel deployment evidence audit for Logistic Hub, Keplex Academy, and LoveChat; publication claims still require browser and contribution verification.
- [ ] Review and classify existing image assets.
- [x] Decide that the owner needs a protected content-management backend.
- [x] Define a single-application direction: Next.js, PostgreSQL, Prisma, and Vercel.
- [x] Confirm editorial engineering visual direction and document motion treatment.

**Exit criteria:** approved information architecture, evidence-backed content inventory, and agreed visual direction.

## Phase 1 — Visual direction and design system
- [x] Select editorial engineering as the approved visual direction.
- [ ] Select typography, color, spacing, layout, and interaction principles.
- [ ] Define responsive behavior and accessibility requirements.
- [x] Specify slide-in/reveal motion, including reduced-motion behavior.
- [ ] Design representative desktop and mobile public pages.
- [ ] Define a separate, restrained admin UI system.

**Exit criteria:** coherent design system and reviewed page direction before substantial UI implementation.

## Phase 2 — Full-stack foundation
- [ ] Initialize Next.js App Router with React and TypeScript.
- [ ] Configure PostgreSQL, Prisma, and versioned migrations.
- [ ] Establish route-handler/server-action, validation, service, and persistence boundaries.
- [ ] Implement GitHub OAuth with a server-side single-owner allowlist.
- [ ] Add protected admin route/layout and session checks.
- [ ] Add linting, formatting, type-checking, tests, and production build scripts.
- [ ] Add automated CI checks.
- [ ] Document environment variables, local setup, migrations, and Vercel deployment.

**Exit criteria:** clean install, type-check, lint, tests, and production build pass; unauthenticated users cannot access admin operations.

## Phase 3 — Portfolio content management
- [ ] Model projects, technologies, media references, and publication state.
- [ ] Implement project create, edit, archive, publish, unpublish, and ordering workflows.
- [ ] Validate all input on the server.
- [ ] Implement public read queries for published content only.
- [ ] Add cache invalidation/revalidation after publication changes.
- [ ] Verify authorization, validation, and publication-boundary tests.

**Exit criteria:** owner can safely manage portfolio content without editing source files; public visitors see published content only.

## Phase 4 — Public portfolio experience
- [ ] Build responsive navigation and page shell.
- [ ] Implement hero, selected work, engineering approach, skills, about, and contact.
- [ ] Connect public pages to published database content.
- [ ] Implement accessible slide-in/reveal motion and reduced-motion behavior.
- [ ] Verify responsive layouts, metadata, image optimization, and performance.

**Exit criteria:** main page works at target breakpoints with accurate content and no placeholder or broken interactions.

## Phase 5 — Project case studies
- [ ] Validate project claims against source repositories and working environments.
- [ ] Build reusable case-study templates.
- [ ] Add selected case studies and verified evidence.
- [ ] Add verified Vercel/live demo links and public repository links where appropriate.
- [ ] Verify direct route navigation, metadata, and outbound links.

**Exit criteria:** every published case study is accurate, attributable, and independently inspectable.

## Phase 6 — Quality, launch, and maintenance
- [ ] Accessibility review.
- [ ] Cross-browser and responsive verification.
- [ ] Security review of admin authentication, authorization, validation, and secrets.
- [ ] Performance and metadata review.
- [ ] Verify resume and contact links.
- [ ] Connect or confirm Vercel production deployment and environment configuration.
- [ ] Verify database backup/recovery expectations and migration procedure.
- [ ] Publish launch checklist and maintenance notes.

**Exit criteria:** production deployment is verified and all public claims, admin safeguards, and links are checked.
