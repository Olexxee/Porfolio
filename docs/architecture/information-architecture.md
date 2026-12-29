# Portfolio Information Architecture

**Status:** Approved implementation direction. This document defines public content boundaries and application structure.

## 1. Audience and primary job
The portfolio serves recruiters and hiring managers screening for backend or full-stack engineering capability, engineering leads assessing technical judgment, and potential collaborators evaluating delivery capability.

The site must answer quickly:
1. What kind of engineer is this?
2. What useful products has this person helped build?
3. What problems do those products address?
4. Where can I preview the work or make contact?

## 2. Positioning
Primary positioning: **Backend-focused Software Engineer | Full-stack capable**.

Avoid unsupported seniority labels, inflated outcomes, and broad skill lists without evidence.

## 3. Navigation
Keep global navigation small: Work, Approach, About, Contact. Add a resume link only when a verified PDF exists. Never expose admin routes in public navigation.

## 4. Main page hierarchy
### Hero
- Name and concise professional title.
- One or two sentences describing the kinds of systems built.
- Primary action: explore selected work.
- Secondary action: contact or view resume, once available.
- No fabricated availability, years of experience, or client claims.

### Selected work
Curate a small number of strong projects rather than listing every repository. Each card should state:
- Project name and product category.
- One-sentence description of the problem it is intended to solve.
- Current project status.
- A small set of technologies.
- A product preview or demo link when verified and safe to share.
- A case-study link.

A live deployment, a source repository, and an accepted end-to-end product are different things. Label previews accurately. A deployment being available does not prove that every product workflow is complete.

### Engineering approach
Describe professional principles at a high level. Do not publish proprietary architecture, detailed internal workflows, business rules, algorithms, data models, operational procedures, security controls, or implementation playbooks.

### Technical strengths
Organize skills by capability rather than a flat logo wall. Prominent skills must be supportable by actual work, but the public explanation need not disclose how a product implements them.

### About
A concise professional summary focused on engineering interests, problem-solving, and collaboration.

### Contact
Use verified contact details and working external links. A mailto link is sufficient initially.

## 5. Public case-study format
Case studies are **product showcases**, not technical design documents. Use this consistent structure:

1. **Project overview:** what the application is.
2. **Intended problem:** the user or business problem it aims to address, stated at a product level.
3. **Product preview:** approved screenshots, a short demo, or a verified live preview.
4. **My contribution:** the author's confirmed role and areas of responsibility.
5. **Technology:** a concise, high-level list of relevant technologies.
6. **Selected capabilities:** a few user-visible capabilities described without revealing proprietary implementation details.
7. **Status:** in progress, experimental, completed, or planned, with limitations stated plainly where needed.

Do not publish detailed architecture diagrams, database schemas, API contracts, pricing or ranking logic, proprietary workflows, partner arrangements, internal operational rules, source-code excerpts, infrastructure topology, or security-sensitive implementation details unless the owner explicitly approves a specific disclosure.

Do not publish performance metrics, user counts, revenue, business outcomes, or claims of production readiness without evidence and explicit approval. Do not imply sole authorship of collaborative work.

## 6. Disclosure and publication policy
Use a default-deny approach for project internals:
- Public by default: product purpose, intended users, approved UI previews, broad technology categories, confirmed personal contribution, and honest project status.
- Requires explicit owner approval: source repository links, detailed feature descriptions, technical decisions, architecture visuals, screenshots containing operational data, and any implementation-level explanation.
- Never publish: credentials, tokens, private customer or partner information, personal data, production identifiers, security weaknesses, private URLs, secrets, or commercially sensitive business logic.

Before publication, review screenshots for names, emails, phone numbers, addresses, order details, IDs, financial data, admin controls, and other operational information. Use redacted or synthetic demonstration data.

The portfolio repository is public. Documentation committed to it must follow the same disclosure policy as the website. Do not treat repository documentation as a private notebook.

## 7. Private content-management area
The owner needs to manage projects, public summaries, status, technologies, approved screenshots/media, preview links, and publication state without editing source files.

The existing project content model already supports the initial public showcase. Do not add a page-builder, arbitrary HTML, or complex content schema unless a demonstrated requirement justifies it.

Initial scope is single-owner. No public sign-up, visitor accounts, comments, newsletter system, or multi-user role matrix.

### Access control
- GitHub OAuth login.
- Server-side allowlist based on a stable GitHub account identifier.
- No admin mutation without a verified authenticated session and owner authorization.
- Secrets and database credentials remain server-only.
- Validate and normalize all content on the server.

### Data lifecycle
- Draft records are visible only in the admin area.
- Published records are eligible for public reads.
- Unpublishing removes content from public queries.
- Archive is preferred to deletion for projects with historical value.
- Public routes return not-found for unpublished content.

## 8. Application architecture
The application uses a single Next.js deployment with PostgreSQL and Prisma.

Request/data flow:
- Public page: Server Component -> content service -> Prisma -> PostgreSQL.
- Admin mutation: authenticated route -> validation -> service -> Prisma -> PostgreSQL.
- UI components do not access the database directly.
- Keep content rules in services and persistence/transaction boundaries in the data layer.
- A separate API deployment is not justified for this portfolio's scope.

## 9. Routes
- / — main portfolio page
- /work/[slug] — individual project showcases
- /admin/login — owner sign-in
- /admin — protected content dashboard
- /admin/projects — project management
- /admin/projects/new — create project
- /admin/projects/[id] — edit project

## 10. Content status taxonomy
- **Implemented:** verified in source or a working deployed environment.
- **In progress:** actively under development; not presented as complete.
- **Planned:** intended but not implemented.
- **Experimental:** prototype or proof of concept.

A polished screenshot is not proof that a backend workflow is implemented. A successful deployment is not proof of end-to-end acceptance.

## 11. Non-functional requirements
- Responsive from small mobile screens through desktop.
- Keyboard-operable navigation and controls.
- Semantic landmarks, headings, labels, and meaningful image alternatives.
- Sufficient color contrast and visible focus states.
- Optimized images and minimal third-party runtime dependencies.
- Fast public rendering and minimal client-side data fetching.
- Search/social metadata and per-project page titles.
- Direct route loading and refresh must work after deployment.
- Admin routes and mutations must be authenticated and owner-authorized.
- Database migrations must be versioned and safely applied.
- No secrets or privileged data exposed in client bundles or public responses.

## 12. Explicitly out of scope for initial release
- Deep technical case studies or public implementation blueprints.
- Detailed system architecture and data-flow diagrams for commercial projects.
- Public source-code excerpts or API documentation.
- Public user registration or multi-user administration.
- Visitor accounts, comments, messaging, or newsletter storage.
- A separate independently deployed API service.
- Complex analytics or tracking.
