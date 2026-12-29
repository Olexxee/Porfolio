# Portfolio Delivery Roadmap

## Phase 0 — Discovery and information architecture
- [x] Inspect the existing repository and legacy implementation.
- [x] Establish backend-focused professional positioning.
- [x] Define the main page hierarchy and public showcase content model.
- [x] Review candidate projects and separate verified facts from claims requiring owner confirmation.
- [ ] Review and classify existing image assets.
- [x] Define a single-application direction: Next.js, PostgreSQL, Prisma, and Vercel.
- [x] Agree the editorial engineering visual direction.
- [x] Define a default-deny public disclosure policy for project internals.

**Exit criteria:** approved information architecture, public-safe project inventory, and agreed visual direction. Asset review remains open.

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
- [x] Configure PostgreSQL, Prisma 7, and versioned migrations.
- [x] Apply migrations to the isolated Neon preview branch.
- [x] Establish server-only Prisma access using the Neon pooled runtime connection.
- [x] Create a least-privilege runtime database role.
- [x] Add linting, type-checking, unit tests, and production build scripts.
- [x] Add automated CI checks; the current PR check passed.
- [x] Connect Vercel preview deployment.
- [x] Add Better Auth GitHub allowlist logic and protected admin route scaffolding.
- [ ] Configure the Better Auth signing secret and GitHub OAuth application credentials.
- [ ] Verify owner-only sign-in and unauthorized-account rejection end to end.
- [ ] Document final environment variables, migration release procedure, and production deployment.

**Exit criteria:** CI passes, preview database schema is applied, admin authentication is configured and tested, and deployment procedure is documented.

## Phase 3 — Portfolio content management
- [x] Model projects, technologies, media references, and publication state.
- [x] Seed provisional projects in the protected preview database without overwriting owner edits.
- [x] Implement project create, edit, archive, publish, and unpublish workflows.
- [x] Add project ordering fields to the editor.
- [x] Implement site profile and contact/social-link editing.
- [x] Validate all input on the server with Zod.
- [x] Keep public read queries restricted to published, non-archived content.
- [ ] Add cache invalidation/revalidation after publication changes and verify it in the browser.
- [ ] Verify authorization, validation, and publication-boundary tests.

**Exit criteria:** owner can manage portfolio content without editing source files; public visitors see published content only.

## Phase 4 — Public portfolio experience
- [x] Build responsive navigation and initial page shell.
- [x] Implement hero, selected work, engineering approach, skills, about, and contact sections.
- [x] Build initial project showcase routes.
- [x] Connect public pages to published database content.
- [x] Replace public project fixtures with database-backed preview records.
- [ ] Verify responsive layouts, metadata, image optimization, accessibility, and performance.

**Exit criteria:** public site is database-backed, accurate, responsive, and contains no unapproved placeholder claims.

## Phase 5 — Product showcases and publication safety
- [x] Define a product-showcase format that explains purpose without exposing implementation blueprints.
- [x] Replace detailed public evidence notes with publication-safe project summaries.
- [ ] Confirm personal contribution and collaboration boundaries for each project.
- [ ] Browser-verify preview links and record exactly what was tested.
- [ ] Review and approve project screenshots and short demonstrations.
- [ ] Review all public repository documentation for commercially sensitive details.
- [ ] Publish only approved product descriptions, previews, broad technology summaries, and project statuses.

**Exit criteria:** every public project page is accurate, useful to a reviewer, and within the owner's disclosure boundary.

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
