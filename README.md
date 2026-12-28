# Olexxee — Engineering Portfolio

A backend-focused software engineering portfolio showcasing selected software projects, engineering decisions, and implementation evidence.

> Current status: discovery and information-architecture phase. The existing site is a legacy HTML/CSS/Bootstrap implementation. The replacement application has not been built yet.

## Product goals
- Communicate a clear backend-first, full-stack engineering profile.
- Present credible projects with verifiable implementation details.
- Explain engineering problems, architecture, trade-offs, and outcomes through case studies.
- Make it easy for recruiters, engineering leads, and collaborators to inspect work and make contact.
- Keep the site fast, accessible, responsive, and inexpensive to operate.

## Proposed technology direction
- React
- TypeScript
- Vite
- CSS architecture to be selected during visual-design exploration
- Markdown or typed local content for project case studies
- Vercel for static hosting and continuous deployment

No application backend or database is planned for the initial release. Any future contact-form delivery should use a narrowly scoped serverless/email integration rather than introducing a general-purpose API without a real need.

## Information architecture
1. Hero — role positioning, concise value proposition, primary calls to action.
2. Selected work — curated projects with clear status and role labels.
3. Engineering approach — how problems are investigated, systems are designed, and changes are delivered.
4. Technical strengths — skills supported by actual project evidence.
5. About — concise professional background and working approach.
6. Contact — verified professional contact channels.

Each selected project gets a dedicated case study covering context, contribution, architecture, engineering challenges, implementation status, and evidence.

## Engineering principles
- Do not claim features, metrics, users, production readiness, or outcomes without evidence.
- Distinguish implemented, in-progress, planned, and experimental work.
- Prefer semantic HTML, accessible interactions, responsive layouts, and performance-conscious assets.
- Keep content separate from presentation.
- Avoid unnecessary state-management, API, database, and animation dependencies.
- Document decisions and phase completion in docs/.
- Work on reviewable branches; do not replace the default-branch site until the replacement is reviewed and verified.

## Documentation
- [Information architecture and content model](docs/architecture/information-architecture.md)
- [Delivery roadmap](docs/roadmap.md)

## Development
The application toolchain has not yet been initialized. Setup instructions will be added when the React + TypeScript + Vite foundation is implemented.
