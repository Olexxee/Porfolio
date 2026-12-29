import type { AdminProject } from "./project.types";

export type PublicPortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: "In progress" | "Experimental" | "Completed" | "Planned";
  summary: string;
  overview: string;
  technologies: string[];
  links: {
    label: string;
    href: string;
    kind: "deployment" | "source" | "documentation" | "external";
  }[];
  media: {
    url: string;
    altText: string;
    caption: string | null;
    kind: "image" | "video" | "diagram";
  }[];
  sections: { heading: string; body: string }[];
  currentLimitations: string;
};

const statusLabels = {
  IN_PROGRESS: "In progress",
  EXPERIMENTAL: "Experimental",
  COMPLETED: "Completed",
  PLANNED: "Planned",
} as const;

export function toPublicProject(
  project: AdminProject,
  index: number,
): PublicPortfolioProject {
  return {
    slug: project.slug,
    number: String(index + 1).padStart(2, "0"),
    title: project.title,
    category: project.category,
    status: statusLabels[project.status],
    summary: project.summary,
    overview: project.overview,
    technologies: project.technologies,
    links: project.links.map((link) => ({
      label: link.label,
      href: link.url,
      kind: link.kind.toLowerCase() as PublicPortfolioProject["links"][number]["kind"],
    })),
    media: project.media.map((item) => ({
      url: item.url,
      altText: item.altText,
      caption: item.caption,
      kind: item.kind.toLowerCase() as PublicPortfolioProject["media"][number]["kind"],
    })),
    sections: project.sections.map((section) => ({
      heading: section.heading,
      body: section.bodyMarkdown,
    })),
    currentLimitations: project.currentLimitations ?? "",
  };
}
