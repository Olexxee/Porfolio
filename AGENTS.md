# Engineering instructions

## Product and content
- This is a backend-focused engineering portfolio with evidence-led case studies and a private owner-only CMS.
- Never invent features, metrics, users, business outcomes, production readiness, or personal contributions.
- Keep project status explicit: implemented, in progress, planned, or experimental.
- A Vercel deployment marked READY is not proof of end-to-end product acceptance.
- A public demo, source repository, and case study are distinct evidence channels.

## Architecture
- Next.js App Router, React, TypeScript, PostgreSQL, Prisma 7, and Better Auth.
- Keep one deployable application; do not introduce a separate Express API without a demonstrated need.
- Dependency flow: route/controller -> validator -> service -> repository/database.
- Services own content and domain rules. Database code owns persistence and transaction boundaries.
- Keep database access server-only. Never import Prisma or privileged environment variables into client components.
- Keep admin writes behind authentication, owner authorization, and server-side validation.
- GitHub OAuth is restricted by immutable GitHub user ID. No public registration or password login.
- Runtime database credentials must use a least-privilege read/write role. Migration credentials remain separate.

## UI
- Follow docs/design/visual-direction.md.
- Use semantic HTML, accessible labels, visible focus states, and mobile-first layouts.
- Keep the public site editorial and evidence-led.
- Reveal motion must progressively enhance content; content stays visible without JavaScript.
- Respect prefers-reduced-motion. Animate transform and opacity only.

## Workflow
- Audit before modifying existing behaviour.
- Run lint, type-check, tests, and production build before calling a change verified.
- Keep database migrations versioned and review SQL before applying them.
- Preview migrations may target only the dedicated Neon preview branch.
- Never commit secrets, local environment files, generated Prisma output, or database credentials.
- Update README and phase documentation when architecture or delivery status changes.
