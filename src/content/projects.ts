export type ProjectStatus = "In progress" | "Experimental";
export type ProjectLink = { label: string; href: string; kind: "deployment" | "source" };
export type ProjectSection = { heading: string; body: string };
export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: ProjectStatus;
  summary: string;
  technologies: string[];
  links: ProjectLink[];
  sections: ProjectSection[];
  currentLimitations: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "logistic-hub",
    number: "01",
    title: "Logistic Hub",
    category: "Logistics platform",
    status: "In progress",
    summary: "A logistics platform for parcel delivery and multi-leg operations across customers, drivers, transport partners, and hubs.",
    technologies: ["Node.js 22", "Express 5", "PostgreSQL", "Prisma 6", "React", "TypeScript", "Vercel"],
    links: [
      { label: "Customer deployment", href: "https://logistichub-ten.vercel.app", kind: "deployment" },
      { label: "Operations deployment", href: "https://logistic-frontend-peach.vercel.app", kind: "deployment" },
      { label: "Backend source", href: "https://github.com/Olexxee/Logistic-Hub", kind: "source" },
      { label: "Customer frontend", href: "https://github.com/Olexxee/logistichub", kind: "source" },
      { label: "Operations frontend", href: "https://github.com/Olexxee/logistic-frontend", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "The backend README defines a Nigeria-focused logistics platform covering parcel delivery, inter-state shipments, and passenger rides. The customer experience and operational workspaces live in separate frontend repositories. The backend remains authoritative for authorization, domain rules, persistence, and operational services."
      },
      {
        heading: "Engineering focus",
        body: "The source-backed lifecycle audit distinguishes ParcelBooking, DeliveryLeg, DriverAssignment, PartnerDeliveryAssignment, PaymentAttempt, and CustodyHandover as separate aggregates. A booking can span multiple executable legs, and assignment is not the same as custody. This separation is important for partner handoffs, hub intake and release, and delivery completion."
      },
      {
        heading: "System shape",
        body: "The backend uses Node.js ES modules, Express 5, PostgreSQL, and Prisma 6. The customer frontend uses React, TypeScript, Vite, and React Router; the separate operational frontend serves Admin, Driver Hub, Support, Partner, and Hub workspaces. The two frontend projects have Vercel production deployment records in READY state."
      }
    ],
    currentLimitations: "The product remains in active development. Vercel deployment readiness does not establish that customer booking, partner execution, custody, and financial workflows have passed end-to-end acceptance. Passenger rides are part of the documented product scope but are not presented here as a verified bookable workflow."
  },
  {
    slug: "keplex-academy",
    number: "02",
    title: "Keplex Academy",
    category: "Education and registration",
    status: "In progress",
    summary: "A registration and training platform with guarded enrolment, payment reconciliation, and post-registration onboarding workflows.",
    technologies: ["Node.js", "Express", "PostgreSQL", "Prisma", "Zod", "Paystack", "Vercel"],
    links: [
      { label: "Application deployment", href: "https://kpxacademy.com.ng", kind: "deployment" },
      { label: "Backend source", href: "https://github.com/Olexxee/keplex-registration-backend", kind: "source" },
      { label: "Frontend source", href: "https://github.com/Olexxee/kpx-academy", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "The backend supports user registration, authentication, training programmes, course enrolment, payments, notifications, and protected administrative operations. Registration is treated as a business lifecycle rather than a single form submission."
      },
      {
        heading: "Engineering focus",
        body: "The registration recovery design enforces one active registration per normalized programme/email identity, preserves historical registration and payment records, and blocks a new attempt while an earlier payment outcome remains unresolved or financially settled. PostgreSQL uniqueness and transaction-scoped advisory locking protect concurrent creation. Paystack webhooks verify the raw-body HMAC signature and reconcile provider state server-side; partial refunds are not incorrectly treated as full reversals."
      },
      {
        heading: "System shape",
        body: "The backend uses Node.js, Express, Prisma, PostgreSQL, and Zod with separate route, validation, controller, service, and database responsibilities. Its email outbox has tests for distinct job claims, retry scheduling, dead-letter handling, and stale-job recovery. The frontend is a separate React and TypeScript application deployed through Vercel."
      }
    ],
    currentLimitations: "The custom domain has a Vercel production deployment record in READY state, but that alone does not prove the current registration and payment journey has passed browser acceptance. The Academy's payment mode and legal-publication readiness must be described accurately; this portfolio does not claim live payment processing."
  },
  {
    slug: "lovechat-backend",
    number: "03",
    title: "LoveChat backend",
    category: "Messaging backend prototype",
    status: "Experimental",
    summary: "A FastAPI backend prototype for a private two-person messaging app, focused on idempotent sends, durable delivery events, and reconnect recovery.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic", "WebSockets"],
    links: [
      { label: "Backend source", href: "https://github.com/Olexxee/love-chat-backend", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "The backend repository describes a private two-person messaging application. This case study is intentionally limited to the backend; the associated Expo repository still has its starter-template README and is not evidence of a completed mobile client."
      },
      {
        heading: "Engineering focus",
        body: "The message service accepts a client_message_id for retry-safe message creation and persists delivery events alongside message, read, and delete operations. Event ID allocation locks the conversation row, providing an ordered recovery cursor. The WebSocket route authenticates the connection and verifies conversation access before processing message actions."
      },
      {
        heading: "System shape",
        body: "The backend uses FastAPI, SQLAlchemy, PostgreSQL, and Alembic. Its tests exercise paginated message history, persisted delivery-event ordering, read receipts, and deletion events. Durable history and event replay are treated separately from the transient WebSocket connection."
      }
    ],
    currentLimitations: "No verified public deployment is available. The associated mobile repository is still an Expo starter project, so this is presented as an experimental backend prototype rather than a completed end-to-end messaging product."
  }
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((project) => project.slug === slug);
}
