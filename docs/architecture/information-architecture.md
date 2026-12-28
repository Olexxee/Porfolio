# Portfolio Information Architecture

**Status:** Proposed baseline for design exploration. This document defines content structure and navigation, not final visual design.

## 1. Audience and primary job

The portfolio serves recruiters and hiring managers screening for backend or full-stack engineering capability, engineering leads assessing technical judgment and implementation depth, and potential collaborators evaluating delivery capability.

The site must answer quickly:
1. What kind of engineer is this?
2. What has this person actually built?
3. What engineering problems can they handle?
4. Where can I inspect the work or make contact?

## 2. Positioning

Primary positioning: **Backend-focused Software Engineer | Full-stack capable**.

Avoid generic claims such as "I build great websites", unsupported seniority labels, and broad skill lists without evidence. The hero should communicate the type of engineering work and direct visitors to selected projects.

## 3. Navigation model

Keep global navigation small:
- Work
- Engineering approach
- About
- Contact

A resume link may be included once a verified PDF exists. Avoid dropdown navigation and duplicate routes for simple content sections.

## 4. Main page hierarchy

### Hero
- Name and concise professional title.
- One or two sentences describing the kind of systems built.
- Primary action: explore selected work.
- Secondary action: contact or view resume, once available.
- No fabricated availability, years of experience, or client claims.

### Selected work
Curate three to five projects rather than displaying every repository.

Each project card should state:
- Project name
- Product category and problem
- Author's contribution
- Current status
- Principal technologies
- Link to a detailed case study
- Live demo or source repository only when the destination is verified and suitable for public viewing

Initial candidates for evidence review include Logistic Hub, Keplex, and LoveChat. Their inclusion and descriptions are not approved until implementation evidence is checked. Other projects may be included if they strengthen the portfolio.

### Engineering approach
Explain engineering practices demonstrated by the work, not generic soft-skill slogans. Potential themes to validate against source code include domain modelling, API design, data modelling, transaction boundaries, authentication and authorization, integrations, background processing, testing, deployment, and operational diagnostics.

### Technical strengths
Organize skills by capability rather than a flat logo wall. Each prominent skill should map to at least one project or implementation example. Do not list technologies solely because they appeared in an earlier draft.

### About
A short professional summary focused on engineering interests, problem-solving approach, and collaboration. Personal details remain optional and should not displace technical evidence.

### Contact
Use verified contact details and working external links. A mailto link is sufficient for the first release. A database-backed contact workflow is out of scope.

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

## 6. Route strategy

Proposed route model:
- / — main portfolio page
- /work/:slug — individual project case studies
- /resume — optional only if a web-readable resume experience is justified; otherwise link to PDF

The initial implementation may use a lightweight client-side router or static route generation. Select the least complex option that supports direct navigation, refresh, metadata, and reliable deployment.

## 7. Content status taxonomy

- **Implemented:** verified in source or a working deployed environment.
- **In progress:** actively under development; not presented as complete.
- **Planned:** intended but not implemented.
- **Experimental:** prototype or proof of concept.

Do not use a polished screenshot as proof that a backend workflow is implemented.

## 8. Non-functional requirements

- Responsive from small mobile screens through desktop.
- Keyboard-operable navigation and controls.
- Semantic landmarks, headings, labels, and meaningful image alternatives.
- Sufficient color contrast and visible focus states.
- Optimized images and minimal third-party runtime dependencies.
- Fast first render and no unnecessary client-side data fetching.
- Search/social metadata and per-case-study page titles.
- Direct route loading and refresh must work after deployment.

## 9. Explicitly out of scope for initial release

- User accounts or authentication
- Database and general-purpose backend API
- Admin dashboard or CMS
- Dynamic comments or visitor profiles
- Newsletter subscription storage
- Analytics beyond a privacy-conscious, justified option
- Complex animation systems

## 10. Design exploration questions

Visual direction remains open. The next design phase should compare a small number of coherent directions against these criteria:
- Does it feel like a serious engineering portfolio rather than a generic agency template?
- Is project evidence more prominent than decoration?
- Can a technical reviewer scan architecture and implementation details comfortably?
- Does the design remain distinctive without excessive motion or visual noise?
- Does it work well on mobile?

The final visual system should be selected after reviewing these trade-offs, not assumed from the framework choice.
