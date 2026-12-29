import { describe, expect, it } from "vitest";
import { toPublicProject } from "./project.view";
import type { AdminProject } from "./project.types";

const project: AdminProject = {
  id: "project_1",
  title: "Private project",
  slug: "private-project",
  summary: "A public-safe description of the product and its purpose.",
  overview: "PRIVATE INTERNAL ARCHITECTURE",
  currentLimitations: "PRIVATE OPERATIONAL LIMITATIONS",
  category: "Product",
  role: "Backend",
  status: "IN_PROGRESS",
  featured: false,
  sortOrder: 0,
  isPublished: true,
  publishedAt: null,
  createdAt: "2026-01-01T00:00:00.000Z",
  updatedAt: "2026-01-01T00:00:00.000Z",
  technologies: ["Node.js", "PostgreSQL"],
  sections: [
    {
      id: "section_1",
      heading: "Private engineering notes",
      bodyMarkdown: "PRIVATE BUSINESS RULES AND DATA MODEL",
      sortOrder: 0,
    },
  ],
  links: [
    {
      id: "link_1",
      label: "Preview",
      url: "https://preview.example.com",
      kind: "DEPLOYMENT",
      sortOrder: 0,
    },
    {
      id: "link_2",
      label: "Source",
      url: "https://github.com/example/private-project",
      kind: "SOURCE",
      sortOrder: 1,
    },
    {
      id: "link_3",
      label: "Internal notes",
      url: "https://docs.example.com/internal",
      kind: "DOCUMENTATION",
      sortOrder: 2,
    },
  ],
  media: [],
};

describe("public project projection", () => {
  it("exposes product metadata and deployment previews only", () => {
    const published = toPublicProject(project, 0);

    expect(published.summary).toBe(project.summary);
    expect(published.links).toEqual([
      {
        label: "Preview",
        href: "https://preview.example.com",
        kind: "deployment",
      },
    ]);
  });

  it("does not serialize private overview, limitations, or editorial sections", () => {
    const serialized = JSON.stringify(toPublicProject(project, 0));

    expect(serialized).not.toContain("PRIVATE INTERNAL ARCHITECTURE");
    expect(serialized).not.toContain("PRIVATE OPERATIONAL LIMITATIONS");
    expect(serialized).not.toContain("PRIVATE BUSINESS RULES AND DATA MODEL");
    expect(serialized).not.toContain("github.com/example/private-project");
    expect(serialized).not.toContain("docs.example.com/internal");
  });
});
