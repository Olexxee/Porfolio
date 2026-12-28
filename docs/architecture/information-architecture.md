# Portfolio Information Architecture

**Status:** Proposed baseline for design exploration and implementation planning. This document defines content structure and application boundaries, not final visual design.

## 1. Audience and primary job
The portfolio serves recruiters and hiring managers screening for backend or full-stack engineering capability, engineering leads assessing technical judgment and implementation depth, and potential collaborators evaluating delivery capability.

The site must answer quickly:
1. What kind of engineer is this?
2. What has this person actually built?
3. What engineering problems can they handle?
4. Where can I inspect the work or make contact?

## 2. Positioning
Primary positioning: **Backend-focused Software Engineer | Full-stack capable**.

Avoid generic claims such as "I build great websites", unsupported seniority labels, and broad skill lists without evidence.

## 3. Navigation model
Keep global navigation small: Work, Engineering approach, About, Contact. A resume link may be included once a verified PDF exists. The admin route is private and must not appear in public navigation.

## 4. Main page hierarchy
### Hero
- Name and concise professional title.
- One or two sentences describing the kind of systems built.
- Primary action: explore selected work.
- Secondary action: contact or view resume, once available.
- No fabricated availability, years of experience, or client claims.

### Selected work
Curate three to five projects rather than displaying every repository. Each card should state:
- Project name, product category, and problem.
- Author's contribution and current status.
- Principal technologies.
- Link to a detailed case study.
- Verified live application/demo URL, including Vercel deployments where available.
- Public source repository only when verified and suitable for public viewing.

A live deployment, source repository, and case study are separate evidence types. A deployment does not establish that all backend workflows are complete. Label demos accurately and do not link to private or unstable environments.

Initial candidates for evidence review include Logistic Hub, Keplex, and LoveChat. Their inclusion and descriptions are not approved until implementation evidence is checked.

### Engineering approach
Explain engineering practices demonstrated by the work, not generic slogans. Potential themes to validate include domain modelling, API design, data modelling, transaction boundaries, authentication and authorization, integrations, background processing, testing, deployment, and operational diagnostics.

### Technical strengths
Organize skills by capability rather than a flat logo wall. Each prominent skill should map to at least one project or implementation example.

### About
A short professional summary focused on engineering interests, problem-solving approach, and collaboration. Personal details remain optional.

### Contact
Use verified contact details and working external links. A mailto link is sufficient initially; a database-backed contact workflow is not part of the content-management requirement.

## 5. Case-study information model
Each case study should follow a consistent structure:
1. Overview: what the product does and who it serves.
2. Problem: the concrete problem or workflow being addressed.
3. Role and scope: what the author personally designed or implemented.
4. System design: relevant components, data flow, and boundaries.
5. Key engineering decisions: decisions and alternatives considered.
6. Hard problems: constraints, edge cases, and how they were handled.
7. Verification: tests, deployment evidence, screenshots, or working demo.
8. Status and limitations: what is complete, incomplete, or planned.
9. Links: repository, demo, and related technical material.

A case study must not imply sole authorship of collaborative work. Metrics must have a traceable source.

## 6. Private content-management area
The owner needs to manage projects and case studies (create, edit, publish, unpublish, archive, reorder), technologies/tags, screenshots/media references, live demo/preview/source links, and selected home-page profile/contact content.

Initial scope is deliberately single-owner. No public sign-up, visitor accounts, comments, newsletter system, or multi-user role matrix.

### Access control
- GitHub OAuth login.
- Server-side allowlist based on a stable GitHub account identifier, not a client-supplied username or email alone.
- No admin mutation without a verified authenticated session and owner authorization.
- Secrets and database credentials remain server-only.
- Validate and normalize all content on the server.

### Data lifecycle
- Draft records are visible only in the admin area.
- Published records are eligible for public reads.
- Unpublishing removes content from public queries.
- Deletion should be deliberate; archive is preferred for projects with historical value.
- Public routes use stable slugs and return not-found for unpublished content.

## 7. Application architecture
Proposed deployment is a single Next.js application on Vercel with managed PostgreSQL on Neon and Prisma for persistence.

Request/data flow:
- Public page: Server Component -> content query/service -> Prisma -> PostgreSQL.
- Admin mutation: authenticated server action or route handler -> Zod validation -> service layer -> Prisma -> PostgreSQL.
- UI components do not access the database directly.
- Content rules belong in services; persistence and transaction boundaries belong in the data layer.
- No separate Express service is justified for this scope.

Use server-side rendering for public project content and cache/revalidation deliberately after admin publication changes. Avoid turning the public portfolio into a client-heavy SPA.

## 8. Route strategy
- / — main portfolio page
- /work/[slug] — individual project case studies
- /admin/login — owner sign-in
- /admin — protected content dashboard
- /admin/projects — project management
- /admin/projects/new — create project
- /admin/projects/[id] — edit project

Public case-study routes must support direct navigation, refresh, metadata, and reliable deployment.

## 9. Content status taxonomy
- **Implemented:** verified in source or a working deployed environment.
- **In progress:** actively under development; not presented as complete.
- **Planned:** intended but not implemented.
- **Experimental:** prototype or proof of concept.

Do not use a polished screenshot as proof that a backend workflow is implemented.

## 10. Non-functional requirements
- Responsive from small mobile screens through desktop.
- Keyboard-operable navigation and controls.
- Semantic landmarks, headings, labels, and meaningful image alternatives.
- Sufficient color contrast and visible focus states.
- Optimized images and minimal third-party runtime dependencies.
- Fast public rendering and minimal client-side data fetching.
- Search/social metadata and per-case-study page titles.
- Direct route loading and refresh must work after deployment.
- Admin routes and mutations must be authenticated and owner-authorized.
- Database migrations must be versioned and safely applied.
- No secrets or privileged data exposed in client bundles or public responses.

## 11. Explicitly out of scope for initial release
- Public user registration or multi-user administration.
- Visitor accounts, comments, or messaging.
- Newsletter subscription storage.
- A separate independently deployed API service.
- Complex analytics or tracking.
- Complex animation systems.

## 12. Design exploration questions
Visual direction remains open. Compare coherent directions against these criteria:
- Does it feel like a serious engineering portfolio rather than a generic agency template?
- Is project evidence more prominent than decoration?
- Can a technical reviewer scan architecture and implementation details comfortably?
- Does the design remain distinctive without excessive motion or visual noise?
- Does it work well on mobile?
- Does the admin interface prioritize clarity and safe content editing over visual novelty?

The final visual system should be selected after reviewing these trade-offs, not assumed from the framework choice.
