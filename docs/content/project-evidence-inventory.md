# Project evidence inventory

**Audit date:** 28 December 2026  
**Purpose:** Separate repository evidence, deployment evidence, and claims that still require owner confirmation before publication.

A successful deployment is not proof of end-to-end acceptance. A README is not proof that every described workflow is currently reachable. Public copy must preserve these distinctions.

## 1. Logistic Hub

**Portfolio status:** In progress  
**Candidate presentation:** Full-stack logistics platform with backend domain modelling as the primary technical story.

### Repositories
- Backend: https://github.com/Olexxee/Logistic-Hub — README snapshot 8a3c84e9aa4e8cad1915b24024eab1360e04abac.
- Customer frontend: https://github.com/Olexxee/logistichub — README snapshot 61fb07601800062a1513139f0264d4c2378005f3.
- Operations frontend: https://github.com/Olexxee/logistic-frontend — README snapshot f17af67fa53044426e20640568aba8c3677c0f00.

### Evidence reviewed
- Backend README documents Node.js 22, Express 5, PostgreSQL, Prisma 6, /api/v1, and the repository boundary between backend, customer frontend, and operational frontend.
- Backend source audit docs/engineering/booking-delivery-lifecycle-source-audit.md (snapshot c2b9dd104e7257935a5f87c1686f0191226c9034) traces separate booking, delivery-leg, driver assignment, payment, and custody transitions.
- Backend partner/custody topology audit docs/engineering/partner-custody-execution-topology.md (snapshot e7db540d5386a1248d804e7c63ad1d5e6fff961b) documents partner execution, custody handovers, hub intake, and recovery boundaries.
- Customer README documents the React 19, TypeScript 5, Vite 7, and React Router 7 client and explicitly warns that source routes and deployment status do not prove release readiness.
- Operations README documents the separate Admin, Driver Hub, Support, Partner, and Hub workspaces.

### Vercel deployment evidence
- Customer project: logistichub, latest production deployment dpl_H4o8UzqdJSkkYQsYqpfJnApweavj, READY. Domain: https://logistichub-ten.vercel.app.
- Operations project: logistic-frontend, latest production deployment dpl_E1ZikNsthqYwQU39xAMK7EYcaHBb, READY. Domain: https://logistic-frontend-peach.vercel.app.

### Publication limits
- Present the product as in progress.
- Do not claim passenger rides are bookable merely because rides are in the documented product scope.
- Do not imply that Vercel READY proves parcel booking, partner assignment, custody, payment, or settlement acceptance.
- The user's exact personal contribution and any collaborative contributions still need explicit attribution.

## 2. Keplex Academy

**Portfolio status:** In progress  
**Candidate presentation:** Registration and training backend with payment integrity and operational onboarding.

### Repositories
- Backend: https://github.com/Olexxee/keplex-registration-backend — README snapshot 20895ba6d84aa52b6540ef51c3a51babfe5cd1c2.
- Frontend: https://github.com/Olexxee/kpx-academy — README snapshot 34811f3d575075400077a8bce04258462e4e5f6b.

### Evidence reviewed
- Backend README documents Node.js, Express, Prisma, PostgreSQL, Zod, layered request handling, authentication, training programmes, registrations, payments, notifications, and administrative operations.
- docs/registration-reentry-and-payment-recovery.md (snapshot e692f639c6c3451ecd7785d82ae2d229f503be49) documents active-registration uniqueness, PostgreSQL advisory locking, historical payment checks, and safe re-entry rules.
- docs/payment-webhook-reconciliation.md (snapshot aac0d948d595c9132916d044fbdf14a96b232855) documents raw-body HMAC-SHA512 signature verification, server-side transaction verification, idempotent reconciliation, and the partial-refund boundary.
- Email outbox test snapshot cc26517e29a4955684464b173740603466fb2351 exercises distinct claims, retry scheduling, dead-letter handling, and stale-job reclamation.
- Frontend README describes programme management, registration, Telegram onboarding, and organization content, but its README also contains unrelated storefront features. Keep the portfolio story focused on the Academy registration journey.

### Vercel deployment evidence
- Vercel project: kpx-academy, latest production deployment dpl_4dqtg3AwWFFhTL1cQUGg86gbQXNz, READY.
- Custom domain: https://kpxacademy.com.ng.

### Publication limits
- Present the project as in progress.
- READY is deployment status, not browser acceptance of registration, consent, payment, or onboarding.
- Do not imply live Paystack payment processing without a separate verified live-mode acceptance record.
- The user's exact personal contribution and any collaborative contributions still need explicit attribution.

## 3. LoveChat backend

**Portfolio status:** Experimental  
**Candidate presentation:** Backend prototype focused on message durability and recovery.

### Repositories
- Backend: https://github.com/Olexxee/love-chat-backend — README snapshot 5a8abbf4c8df1dd6391c2a03bd7003ccb83d37b0.
- Related mobile repository: https://github.com/Olexxee/lovechat — README snapshot 4d67aec2af22c45d4b7d972dedf5b33ce6ec9e85.

### Evidence reviewed
- Backend source app/services/message.py (snapshot 4a1652de9a3236c3bff83aa6068462688c64a163) includes client message IDs, persisted delivery events, conversation locking for event ordering, read/deletion handling, and paginated history.
- WebSocket route app/routes/websocket.py (snapshot 50a5be20028ef8c98ba0b059f2e98bacde507d60) authenticates the socket and checks conversation access before processing message actions.
- tests/test_delivery_events.py (snapshot 4dfc0d42294416cca2276397c2b8ab7c86727250) tests message pagination and persisted message/read/delete event ordering.
- The related mobile repository README remains the default Expo starter template. It is not evidence of a completed mobile client.

### Deployment evidence
- No verified Vercel or public application deployment was found in the Vercel project inventory.

### Publication limits
- Title and describe this as a backend prototype, not a completed messaging product.
- Do not link the starter mobile repository as a finished client.
- Do not claim a public demo or end-to-end mobile acceptance.
- The user's exact personal contribution still needs explicit attribution.

## 4. Publication gates still open

Before publishing final case studies:
- Confirm the exact role and contribution for each project; do not infer sole authorship from repository ownership.
- Browser-test the Vercel application domains and record the date and tested user journey.
- Review screenshots and classify existing assets; no image asset has yet been approved for public use.
- Confirm which repositories and operational details may be shown publicly.
- Confirm public display name, professional contact address, and resume destination.
