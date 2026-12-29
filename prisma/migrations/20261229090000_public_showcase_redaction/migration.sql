-- Redact only the original, untouched preview seed content.
-- The exact-summary guards prevent this cleanup from overwriting owner-edited projects.
UPDATE "projects"
SET "summary" = CASE "slug"
  WHEN 'logistic-hub' THEN 'A platform intended to make parcel delivery easier to arrange and help logistics businesses coordinate their services.'
  WHEN 'keplex-academy' THEN 'A platform intended to help a training academy present its programmes, register learners, and support their onboarding.'
  WHEN 'lovechat-backend' THEN 'An experimental messaging application project exploring a simpler way for two people to communicate privately.'
  ELSE "summary"
END
WHERE
  ("slug" = 'logistic-hub' AND "summary" = 'A logistics platform for parcel delivery and multi-leg operations across customers, drivers, transport partners, and hubs.')
  OR ("slug" = 'keplex-academy' AND "summary" = 'A registration and training platform with guarded enrolment, payment reconciliation, and post-registration onboarding workflows.')
  OR ("slug" = 'lovechat-backend' AND "summary" = 'A FastAPI backend prototype for a private two-person messaging app, focused on idempotent sends, durable delivery events, and reconnect recovery.');

-- Remove only the original detailed seed sections when their exact content is still present.
DELETE FROM "project_sections" AS section
USING "projects" AS project
WHERE section."projectId" = project."id"
  AND (
    (project."slug" = 'logistic-hub' AND (
      (section."heading" = 'Product context' AND section."bodyMarkdown" = 'The backend README defines a Nigeria-focused logistics platform covering parcel delivery, inter-state shipments, and passenger rides. The customer experience and operational workspaces live in separate frontend repositories. The backend remains authoritative for authorization, domain rules, persistence, and operational services.')
      OR (section."heading" = 'Engineering focus' AND section."bodyMarkdown" = 'The source-backed lifecycle audit distinguishes ParcelBooking, DeliveryLeg, DriverAssignment, PartnerDeliveryAssignment, PaymentAttempt, and CustodyHandover as separate aggregates. A booking can span multiple executable legs, and assignment is not the same as custody. This separation is important for partner handoffs, hub intake and release, and delivery completion.')
      OR (section."heading" = 'System shape' AND section."bodyMarkdown" = 'The backend uses Node.js ES modules, Express 5, PostgreSQL, and Prisma 6. The customer frontend uses React, TypeScript, Vite, and React Router; the separate operational frontend serves Admin, Driver Hub, Support, Partner, and Hub workspaces. The two frontend projects have Vercel production deployment records in READY state.')
    ))
    OR (project."slug" = 'keplex-academy' AND (
      (section."heading" = 'Product context' AND section."bodyMarkdown" = 'The backend supports user registration, authentication, training programmes, course enrolment, payments, notifications, and protected administrative operations. Registration is treated as a business lifecycle rather than a single form submission.')
      OR (section."heading" = 'Engineering focus' AND section."bodyMarkdown" = 'The registration recovery design enforces one active registration per normalized programme/email identity, preserves historical registration and payment records, and blocks a new attempt while an earlier payment outcome remains unresolved or financially settled. PostgreSQL uniqueness and transaction-scoped advisory locking protect concurrent creation. Paystack webhooks verify the raw-body HMAC signature and reconcile provider state server-side; partial refunds are not incorrectly treated as full reversals.')
      OR (section."heading" = 'System shape' AND section."bodyMarkdown" = 'The backend uses Node.js, Express, Prisma, PostgreSQL, and Zod with separate route, validation, controller, service, and database responsibilities. Its email outbox has tests for distinct job claims, retry scheduling, dead-letter handling, and stale-job recovery. The frontend is a separate React and TypeScript application deployed through Vercel.')
    ))
    OR (project."slug" = 'lovechat-backend' AND (
      (section."heading" = 'Product context' AND section."bodyMarkdown" = 'The backend repository describes a private two-person messaging application. This case study is intentionally limited to the backend; the associated Expo repository still has its starter-template README and is not evidence of a completed mobile client.')
      OR (section."heading" = 'Engineering focus' AND section."bodyMarkdown" = 'The message service accepts a client_message_id for retry-safe message creation and persists delivery events alongside message, read, and delete operations. Event ID allocation locks the conversation row, providing an ordered recovery cursor. The WebSocket route authenticates the connection and verifies conversation access before processing message actions.')
      OR (section."heading" = 'System shape' AND section."bodyMarkdown" = 'The backend uses FastAPI, SQLAlchemy, PostgreSQL, and Alembic. Its tests exercise paginated message history, persisted delivery-event ordering, read receipts, and deletion events. Durable history and event replay are treated separately from the transient WebSocket connection.')
    ))
  );

-- Remove only the original source-code links from these seed records. Keep deployment previews.
DELETE FROM "project_links" AS link
USING "projects" AS project
WHERE link."projectId" = project."id"
  AND link."kind" = 'SOURCE'
  AND (
    (project."slug" = 'logistic-hub' AND link."url" IN (
      'https://github.com/Olexxee/Logistic-Hub',
      'https://github.com/Olexxee/logistichub',
      'https://github.com/Olexxee/logistic-frontend'
    ))
    OR (project."slug" = 'keplex-academy' AND link."url" IN (
      'https://github.com/Olexxee/keplex-registration-backend',
      'https://github.com/Olexxee/kpx-academy'
    ))
    OR (project."slug" = 'lovechat-backend' AND link."url" = 'https://github.com/Olexxee/love-chat-backend')
  );
