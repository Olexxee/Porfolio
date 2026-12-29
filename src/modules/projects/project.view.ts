import type { AdminProject } from "./project.types";

export type PublicPortfolioProject = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: "In progress" | "Experimental" | "Completed" | "Planned";
  summary: string;
  technologies: string[];
  links: {
    label: string;
    href: string;
    kind: "deployment";
  }[];
  media: {
    url: string;
    altText: string;
    caption: string | null;
    kind: "image" | "video" | "diagram";
  }[];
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
    technologies: project.technologies,
    // Source, documentation, and arbitrary external links are private by default.
    // Public project pages expose only owner-managed deployment previews.
    links: project.links
      .filter((link) => link.kind === "DEPLOYMENT")
      .map((link) => ({
        label: link.label,
        href: link.url,
        kind: "deployment" as const,
      })),
    media: project.media.map((item) => ({
      url: item.url,
      altText: item.altText,
      caption: item.caption,
      kind: item.kind.toLowerCase() as PublicPortfolioProject["media"][number]["kind"],
    })),
  };
}
