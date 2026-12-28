# Project Evidence Inventory

**Purpose:** Internal working inventory for selecting portfolio projects. This is not approved public-facing copy. Re-check source and deployment evidence immediately before publication.

## Evidence rules

- A repository README is a project description, not sufficient proof that every listed feature works.
- Source code and tests support implementation claims; test execution results must be tied to a specific commit.
- A Vercel deployment marked READY proves that Vercel completed deployment. It does not prove browser acceptance, API reachability, data correctness, or end-to-end product readiness.
- A public demo, a source repository, and a technical case study are different evidence channels.
- Do not expose private repositories, protected preview URLs, secrets, customer data, or internal operational dashboards.
- State the author's actual contribution separately from the product's overall scope.

## Candidate 1 — Logistic Hub

**Recommendation:** Strong primary engineering case study. Present as an actively developed logistics platform, not as a fully completed product.

### Product description to validate for publication
A Nigeria-focused logistics platform covering parcel delivery, inter-state shipment workflows, and passenger rides. The system separates customer experience, operational workspaces, and an authoritative backend.

### Repositories
- Backend: https://github.com/Olexxee/Logistic-Hub
- Customer frontend: https://github.com/Olexxee/logistichub
- Operational frontend: https://github.com/Olexxee/logistic-frontend

### Verified implementation evidence inspected
- Backend README documents Node.js 22, Express 5, PostgreSQL, Prisma 6, and the repository/service/controller/validator layering.
- Backend source includes multi-leg delivery planning and route resolution. The delivery-route-planner test file verifies same-state hub drop-off, cross-state hub-assisted routing, and route snapshot preservation.
- Custody service source validates the active and verified status of custody parties, assignment/membership relationships, and serializable transaction handling.
- Customer frontend README explicitly distinguishes the customer application from the operational frontend and warns that source implementation or a successful deployment does not establish release readiness.
- Customer frontend documentation says parcel booking is still subject to further end-to-end acceptance and passenger ride booking is not implemented in the audited documentation.
- Operational frontend README describes separate Admin, Driver, Support, Partner, and Hub workspaces. It also distinguishes source implementation from production acceptance.

### Vercel evidence
- Customer frontend project: https://logistichub-ten.vercel.app
  - Vercel deployment record: READY, production target.
  - Production aliases recorded by Vercel include logistichub-ten.vercel.app and logistichub-olexxees-projects.vercel.app.
- Operational frontend project: https://logistic-frontend-peach.vercel.app
  - Vercel deployment record: READY, production target.
  - Production aliases recorded by Vercel include logistic-frontend-peach.vercel.app and logistic-frontend-olexxees-projects.vercel.app.
- Deployment readiness is not end-to-end acceptance. Validate browser access, API connectivity, authentication, and actual user workflows before calling either demo production-ready.

### Suggested portfolio treatment
- Status: In progress.
- Lead with the domain complexity: bookings versus delivery legs, multi-leg routing, assignment versus custody, partner/hub boundaries, and operational pricing/readiness.
- Show a high-level system diagram with the three-repository split.
- Provide separate Customer demo, Operational app (only if suitable for public access), backend source, and case-study links.
- Do not claim all parcel, ride, dispatch, or payment journeys are complete.

## Candidate 2 — Keplex Academy

**Recommendation:** Strong second case study, especially for registration lifecycle, payment integrity, consent governance, and backend workflow design.

### Product description to validate for publication
A training and registration platform supporting programme management, student registration, payment processing, legal/guardian consent, and administrative operations.

### Repositories
- Backend: https://github.com/Olexxee/keplex-registration-backend
- Frontend: https://github.com/Olexxee/kpx-academy

### Verified implementation evidence inspected
- Backend README describes Node.js, Express, Prisma, PostgreSQL, and Zod with separated route, validation, controller, service, and database layers.
- Registration service source validates age-band declarations, requires guardian details for minors, records consent evidence, serializes registration identity operations, and blocks duplicate or unresolved payment re-entry.
- Email outbox service source enqueues deduplicated guardian-verification and Telegram-access messages.
- Backend repository contains tests for registration lifecycle, re-entry policy, Paystack integration/webhooks, payment recovery, and email-outbox behaviour.
- The frontend README describes admin-managed Telegram programme access, public organization information, FAQ management, and site-content administration. These claims still require source-level verification before public copy is written.

### Vercel evidence
- Application domain: https://kpxacademy.com.ng
- Vercel deployment record: READY, production target.
- Vercel project records this custom domain; the project's SSO protection excludes custom domains. Confirm the public browser experience and backend connectivity before publication.

### Suggested portfolio treatment
- Status: Verify current live workflow before choosing between Live and In progress.
- Emphasize registration lifecycle, payment reconciliation, guardian authorization/consent evidence, and transactional email orchestration.
- Show a workflow diagram from registration preparation through consent, payment verification, and post-payment onboarding.
- Link the custom domain, public backend source, and case study after checking current production access.

## Candidate 3 — LoveChat

**Recommendation:** Potential third case study if the mobile client and backend can be demonstrated reliably. Otherwise keep it as an engineering write-up without a live demo.

### Product description to validate for publication
A private two-person messaging application with a mobile client and a FastAPI backend.

### Repositories
- Backend: https://github.com/Olexxee/love-chat-backend
- Mobile client: https://github.com/Olexxee/lovechat

### Verified implementation evidence inspected
- Backend README describes cookie-based registration/login/session refresh/logout, relationship management, REST and WebSocket messaging, replies, idempotency keys, read receipts, soft deletion, attachment uploads, keyset-paginated history, and durable conversation-event replay.
- Backend source includes message serialization, authorized-conversation checks, client-message idempotency handling, delivery-event persistence, and a WebSocket connection manager.
- Backend requirements include FastAPI, SQLAlchemy, PostgreSQL driver, Alembic, Cloudinary, and JWT-related packages.
- The mobile repository is an Expo application with chat, relationship, authentication, notification, and messaging-related screens/components in source. Its README is still the Expo starter template, so the repository's own project documentation is incomplete.

### Vercel evidence
- No matching LoveChat Vercel deployment was found in the Vercel project inventory inspected.
- Do not invent a web demo URL. The mobile app needs a verified distribution/demo path if it is to be linked as a runnable product.

### Suggested portfolio treatment
- Status: In progress / experimental until the mobile app's current end-to-end state is confirmed.
- Emphasize durable message delivery, reconnect recovery, idempotency, and the boundary between REST history and WebSocket delivery.
- A sequence diagram and event-replay explanation may provide stronger evidence than a non-working demo link.

## Other repositories

The GitHub account contains additional repositories and Vercel projects. Do not add them merely to increase the project count. A project should earn space by showing a distinct engineering capability, a meaningful user problem, and inspectable evidence.

## Remaining verification before publication

- Confirm the exact personal contribution and collaboration context for each selected project.
- Run or inspect test/CI evidence for the commit being cited.
- Verify current public demo access and critical user journeys in a browser.
- Confirm whether operational admin applications should be public portfolio links or source-only links.
- Capture fresh, non-sensitive screenshots and diagrams.
- Replace this internal inventory's provisional statuses with evidence-backed public statuses.
