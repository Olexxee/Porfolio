import { describe, expect, it } from "vitest";
import { AppError } from "@/lib/app-error";
import { assertPublishable } from "./project.policy";
import type { ProjectInput } from "./project.types";

const validProject: ProjectInput = {
  title: "A verified portfolio project",
  slug: "verified-portfolio-project",
  summary: "A sufficiently detailed project summary for publication.",
  overview: "A longer overview that explains the product and its purpose.",
  currentLimitations: "Some workflows remain under active development.",
  category: "Engineering project",
  role: "Backend implementation",
  status: "IN_PROGRESS",
  featured: false,
  sortOrder: 0,
  isPublished: true,
  technologies: ["TypeScript"],
  sections: [{ heading: "Engineering", bodyMarkdown: "A detailed engineering section." }],
  links: [{ label: "Source", url: "https://github.com/example/project", kind: "SOURCE" }],
  media: [],
};

function expectAppError(action: () => void, code: string) {
  try {
    action();
    throw new Error("Expected an AppError.");
  } catch (error) {
    expect(error).toBeInstanceOf(AppError);
    expect((error as AppError).code).toBe(code);
  }
}

describe("project publication policy", () => {
  it("allows drafts without public evidence", () => {
    expect(() => assertPublishable({
      ...validProject,
      isPublished: false,
      links: [],
      currentLimitations: "",
    })).not.toThrow();
  });

  it("rejects planned work", () => {
    expectAppError(
      () => assertPublishable({ ...validProject, status: "PLANNED" }),
      "PLANNED_PROJECT_CANNOT_BE_PUBLISHED",
    );
  });

  it("requires a source repository or deployment", () => {
    expectAppError(
      () => assertPublishable({ ...validProject, links: [{ label: "Docs", url: "https://example.com", kind: "DOCUMENTATION" }] }),
      "PUBLISH_EVIDENCE_REQUIRED",
    );
  });

  it("requires limitations for in-progress projects", () => {
    expectAppError(
      () => assertPublishable({ ...validProject, currentLimitations: "" }),
      "PUBLISH_LIMITATIONS_REQUIRED",
    );
  });

  it("requires limitations for experimental projects", () => {
    expectAppError(
      () => assertPublishable({ ...validProject, status: "EXPERIMENTAL", currentLimitations: "" }),
      "PUBLISH_LIMITATIONS_REQUIRED",
    );
  });

  it("allows completed projects with evidence and no limitation note", () => {
    expect(() => assertPublishable({
      ...validProject,
      status: "COMPLETED",
      currentLimitations: "",
    })).not.toThrow();
  });
});
