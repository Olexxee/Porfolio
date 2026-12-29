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
    summary: "A platform intended to make parcel delivery easier to arrange and help logistics businesses coordinate their services.",
    technologies: ["Node.js", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Customer preview", href: "https://logistichub-ten.vercel.app", kind: "deployment" },
      { label: "Operations preview", href: "https://logistic-frontend-peach.vercel.app", kind: "deployment" }
    ],
    sections: [],
    currentLimitations: ""
  },
  {
    slug: "keplex-academy",
    number: "02",
    title: "Keplex Academy",
    category: "Education platform",
    status: "In progress",
    summary: "A platform intended to help a training academy present its programmes, register learners, and support their onboarding.",
    technologies: ["Node.js", "PostgreSQL", "React", "TypeScript"],
    links: [
      { label: "Application preview", href: "https://kpxacademy.com.ng", kind: "deployment" }
    ],
    sections: [],
    currentLimitations: ""
  },
  {
    slug: "lovechat-backend",
    number: "03",
    title: "LoveChat",
    category: "Messaging application prototype",
    status: "Experimental",
    summary: "An experimental messaging application project exploring a simpler way for two people to communicate privately.",
    technologies: ["Python", "FastAPI", "PostgreSQL"],
    links: [],
    sections: [],
    currentLimitations: ""
  }
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return projects.find((project) => project.slug === slug);
}
