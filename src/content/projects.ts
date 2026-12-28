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
    summary: "A logistics platform designed around parcel delivery, multi-leg routing, partner operations, and hub-assisted fulfilment.",
    technologies: ["Node.js", "Express 5", "PostgreSQL", "Prisma", "React", "TypeScript", "Vercel"],
    links: [
      { label: "Customer deployment", href: "https://logistichub-ten.vercel.app", kind: "deployment" },
      { label: "Backend source", href: "https://github.com/Olexxee/Logistic-Hub", kind: "source" },
      { label: "Customer frontend", href: "https://github.com/Olexxee/logistichub", kind: "source" },
      { label: "Operations frontend", href: "https://github.com/Olexxee/logistic-frontend", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "Logistic Hub is being developed as a Nigeria-focused logistics product. Its scope includes parcel delivery and operational workflows that span customers, partners, drivers, and hubs. The customer and operations experiences live in separate frontend repositories and communicate with a shared backend."
      },
      {
        heading: "Engineering focus",
        body: "The backend models delivery plans as potentially multi-leg journeys rather than treating a booking as a single dispatch. The inspected source includes route resolution for hub-assisted journeys and custody checks that validate the active state of parties involved in a handoff. These boundaries matter because route planning, assignment, and custody are related but different domain concerns."
      },
      {
        heading: "System shape",
        body: "The inspected repositories use an Express and Prisma backend with PostgreSQL, alongside separate React and TypeScript customer and operational applications. Vercel has successful production deployment records for the two frontend projects. Deployment readiness is recorded separately from workflow acceptance."
      }
    ],
    currentLimitations: "The product is still under active development. The inspected frontend documentation does not establish that all parcel journeys have passed end-to-end acceptance, and passenger ride booking is not presented as implemented. The deployment links should be treated as application deployments, not proof that every workflow is complete."
  },
  {
    slug: "keplex-academy",
    number: "02",
    title: "Keplex Academy",
    category: "Education and registration",
    status: "In progress",
    summary: "A programme registration platform with payment verification, guardian authorization, and post-registration onboarding workflows.",
    technologies: ["Node.js", "Express", "PostgreSQL", "Prisma", "Zod", "Paystack", "Vercel"],
    links: [
      { label: "Application deployment", href: "https://kpxacademy.com.ng", kind: "deployment" },
      { label: "Backend source", href: "https://github.com/Olexxee/keplex-registration-backend", kind: "source" },
      { label: "Frontend source", href: "https://github.com/Olexxee/kpx-academy", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "Keplex Academy supports programme information and student registration. The inspected backend includes registration, payment, consent, and post-payment onboarding concerns rather than treating registration as a single form submission."
      },
      {
        heading: "Engineering focus",
        body: "The registration service validates age-related requirements and guardian details for minors, records consent evidence, and controls duplicate or unresolved payment re-entry. The email outbox service queues deduplicated guardian-verification and onboarding messages. The repository also contains tests covering registration lifecycle and payment-related behaviour."
      },
      {
        heading: "System shape",
        body: "The backend is built with Node.js, Express, PostgreSQL, Prisma, and Zod. The application deployment is hosted on Vercel and uses the Academy's custom domain. The backend source is public and can be inspected independently of the deployed interface."
      }
    ],
    currentLimitations: "The Vercel deployment record is READY, but the current end-to-end registration and payment journey still needs browser verification before this can be described as a fully accepted live product. Payment mode and operational status must be stated accurately."
  },
  {
    slug: "lovechat",
    number: "03",
    title: "LoveChat",
    category: "Real-time messaging",
    status: "Experimental",
    summary: "A private two-person messaging application exploring durable message history, real-time delivery, and reconnect recovery.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Expo", "React Native"],
    links: [
      { label: "Backend source", href: "https://github.com/Olexxee/love-chat-backend", kind: "source" },
      { label: "Mobile client source", href: "https://github.com/Olexxee/lovechat", kind: "source" }
    ],
    sections: [
      {
        heading: "Product context",
        body: "LoveChat is a private messaging application with a mobile client and a FastAPI backend. Its inspected backend documentation describes relationship-scoped conversations, message history, real-time delivery, read receipts, and attachment handling."
      },
      {
        heading: "Engineering focus",
        body: "The backend source includes conversation authorization checks, client-message idempotency, persisted delivery events, and a WebSocket connection manager. The design separates durable message history from real-time delivery so a reconnecting client can recover events rather than relying only on an active socket."
      },
      {
        heading: "System shape",
        body: "The backend uses FastAPI, SQLAlchemy, PostgreSQL, Alembic, and Cloudinary-related integration packages. The mobile repository is an Expo application with chat and relationship-related screens, but its README remains the Expo starter template."
      }
    ],
    currentLimitations: "No verified public web demo or mobile distribution link was found in the Vercel inventory. The mobile client's current end-to-end state and the author's exact contribution need further verification before this is presented as a completed product."
  }
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((project) => project.slug === slug);
}
