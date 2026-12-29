import { describe, expect, it } from "vitest";
import { projectInputSchema } from "./project.schema";

const validProject = {
  title: "A portfolio project",
  slug: "portfolio-project",
  summary: "A sufficiently long summary for this portfolio project.",
  overview: "A sufficiently detailed overview of the project and its purpose.",
  currentLimitations: "Some workflows are still in progress.",
  category: "Engineering",
  role: "Backend implementation",
  status: "IN_PROGRESS",
  featured: false,
  sortOrder: 0,
  isPublished: false,
  technologies: ["TypeScript", "PostgreSQL"],
  sections: [{ heading: "Engineering", bodyMarkdown: "A sufficiently detailed section body." }],
  links: [{ label: "Source", url: "https://github.com/example/project", kind: "SOURCE" }],
  media: [],
};

describe("project input schema", () => {
  it("accepts valid project content", () => {
    expect(projectInputSchema.safeParse(validProject).success).toBe(true);
  });

  it("rejects non-HTTP media and link URLs", () => {
    const result = projectInputSchema.safeParse({
      ...validProject,
      links: [{ label: "Unsafe", url: "javascript:alert(1)", kind: "EXTERNAL" }],
    });
    expect(result.success).toBe(false);
  });

  it("requires at least one case-study section", () => {
    expect(projectInputSchema.safeParse({ ...validProject, sections: [] }).success).toBe(false);
  });

  it("rejects unexpected fields", () => {
    expect(projectInputSchema.safeParse({ ...validProject, isAdmin: true }).success).toBe(false);
  });
});
