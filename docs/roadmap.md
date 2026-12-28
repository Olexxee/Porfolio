# Portfolio Delivery Roadmap

## Phase 0 — Discovery and information architecture
- [x] Inspect the existing repository and legacy implementation.
- [x] Establish backend-focused professional positioning.
- [x] Define the main page hierarchy and case-study content model.
- [x] Verify candidate projects and technical claims against repository documentation and selected source files.
- [ ] Review and classify existing image assets.
- [x] Decide that the owner needs a protected content-management backend.
- [x] Define a single-application direction: Next.js, PostgreSQL, Prisma, and Vercel.
- [x] Agree the editorial engineering visual direction.

**Exit criteria:** approved information architecture, evidence-backed content inventory, and agreed visual direction. Asset review remains open.

## Phase 1 — Visual direction and design system
- [x] Select typography, colour, spacing, layout, and interaction principles.
- [x] Define responsive behaviour and accessibility requirements.
- [x] Specify slide-in/reveal motion, including progressive enhancement and reduced-motion behaviour.
- [x] Implement the first public desktop/mobile layout pass.
- [ ] Review the deployed preview and refine the design.
- [x] Define a separate, restrained admin UI system.

**Exit criteria:** coherent visual system implemented; final visual review remains open.

## Phase 2 — Full-stack foundation
- [x] Initialize Next.js App Router with React and TypeScript.
- [x] Configure PostgreSQL, Prisma 7, and a versioned initial migration.
- [x] Apply the initial migration to the isolated Neon preview branch and verify the migration record and tables.
- [x] Establish server-only Prisma access using the Neon pooled runtime connection.
- [x] Create a separate runtime role with read/write table access and no schema-create privilege.
- [x] Add linting, type-checking, unit tests, and production build scripts.
- [x] Add automated CI checks; the current PR check passed.
- [x] Connect Vercel preview deployment and align function region with the Neon region.
- [x] Add Better Auth GitHub allowlist logic and protected admin route scaffolding.
- [ ] Configure the Better Auth signing secret and GitHub OAuth application credentials.
- [ ] Verify owner-only sign-in and unauthorized-account rejection end to end.
- [ ] Document final environment variables, migration release procedure, and production deployment.

**Exit criteria:** CI passes, preview database schema is applied, admin authentication is configured and tested, and deployment procedure is documented.

## Phase 3 — Portfolio content management
- [x] Model projects, technologies, media references, and publication state.\n- [x] Seed provisional projects as published only in the protected preview database, without overwriting owner edits.
- [x] Implement project create, edit, archive, publish, and unpublish workflows through protected API routes and an admin editor.\n- [x] Add project ordering fields to the editor; bulk drag-and-drop ordering remains open.
- [x] Implement site profile and contact/social-link editing.
- [x] Validate all input on the server with Zod.
- [x] Keep public read queries restricted to published, non-archived content.
- [ ] Add cache invalidation/revalidation after publication changes and verify it in the browser.
- [ ] Verify authorization, validation, and publication-boundary tests.

**Exit criteria:** owner can safely manage portfolio content without editing source files; public visitors see published content only.

## Phase 4 — Public portfolio experience
- [x] Build responsive navigation and initial page shell.
- [x] Implement hero, selected work, engineering approach, skills, about, and contact sections.
- [x] Build initial case-study routes for the audited project candidates.
- [x] Connect public pages to published database content.
- [x] Replace public project fixtures with database-backed preview records; preview seed does not overwrite owner edits.
- [ ] Verify responsive layouts, metadata, image optimization, accessibility, and performance.

**Exit criteria:** public site is database-backed, accurate, responsive, and contains no unapproved placeholder claims.

## Phase 5 — Project case studies and evidence
- [x] Create a source-backed project evidence inventory.
- [ ] Confirm personal contribution and collaboration boundaries for each project.
- [ ] Browser-verify deployment links and record tested workflows.
- [ ] Review and approve project screenshots and architecture diagrams.
- [ ] Finalize selected case studies and public evidence links.

**Exit criteria:** every published case study is accurate, attributable, and independently inspectable.

## Phase 6 — Quality, launch, and maintenance
- [ ] Accessibility review.
- [ ] Cross-browser and responsive verification.
- [ ] Security review of admin authentication, authorization, validation, and secrets.
- [ ] Performance and metadata review.
- [ ] Verify resume and contact links.
- [ ] Configure production Neon role and Vercel environment variables.
- [ ] Apply production migrations through a separate reviewed release step.
- [ ] Verify production domain and deployment.
- [ ] Publish launch checklist and maintenance notes.

**Exit criteria:** production deployment is verified and all public claims, admin safeguards, and links are checked.
