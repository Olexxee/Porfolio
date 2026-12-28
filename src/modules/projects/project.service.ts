import "server-only";
import { createHash } from "node:crypto";
import { AppError } from "@/lib/app-error";
import { slugify } from "@/lib/slug";
import type { ProjectInput } from "./project.types";
import {
  archiveProjectRecord,
  createProjectRecord,
  findProjectIdBySlug,
  getAdminProjectRecord,
  getPublishedProjectRecordBySlug,
  listAdminProjectRecords,
  listPublishedProjectRecords,
  updateProjectRecord,
} from "./project.repository";

function normalizeInput(input: ProjectInput): ProjectInput & { slug: string } {
  const slug = slugify(input.slug?.trim() || input.title);
  if (!slug) {
    throw new AppError(422, "INVALID_PROJECT_SLUG", "A valid project title or slug is required.");
  }

  const technologies = [
    ...new Map(
      input.technologies.map((name) => [name.trim().toLocaleLowerCase(), name.trim()]),
    ).values(),
  ];

  return {
    ...input,
    slug,
    role: input.role?.trim() || undefined,
    currentLimitations: input.currentLimitations?.trim() || undefined,
    technologies,
  };
}

function technologyRecords(names: string[]) {
  return names.map((name) => {
    const suffix = createHash("sha256")
      .update(name.toLocaleLowerCase())
      .digest("hex")
      .slice(0, 8);
    return {
      name,
      slug: (slugify(name) || "technology") + "-" + suffix,
    };
  });
}

function assertPublishable(input: ProjectInput) {
  if (!input.isPublished) return;

  if (input.status === "PLANNED") {
    throw new AppError(
      422,
      "PLANNED_PROJECT_CANNOT_BE_PUBLISHED",
      "A planned project cannot be published as completed work.",
    );
  }

  if (!input.links.some((link) => link.kind === "SOURCE" || link.kind === "DEPLOYMENT")) {
    throw new AppError(
      422,
      "PUBLISH_EVIDENCE_REQUIRED",
      "Add at least one source repository or verified deployment link before publishing.",
    );
  }

  if (
    input.status !== "COMPLETED" &&
    !input.currentLimitations?.trim()
  ) {
    throw new AppError(
      422,
      "PUBLISH_LIMITATIONS_REQUIRED",
      "In-progress and experimental projects must disclose their current limitations.",
    );
  }
}

export async function listAdminProjects() {
  return listAdminProjectRecords();
}

export async function getAdminProject(id: string) {
  return getAdminProjectRecord(id);
}

export async function listPublishedProjects() {
  return listPublishedProjectRecords();
}

export async function createProject(input: ProjectInput) {
  const normalized = normalizeInput(input);
  const existing = await findProjectIdBySlug(normalized.slug);
  if (existing) {
    throw new AppError(409, "PROJECT_SLUG_CONFLICT", "A project with this slug already exists.");
  }

  assertPublishable(normalized);
  return createProjectRecord(normalized, technologyRecords(normalized.technologies));
}

export async function updateProject(id: string, input: ProjectInput) {
  const current = await getAdminProjectRecord(id);
  if (!current) {
    throw new AppError(404, "PROJECT_NOT_FOUND", "The requested project does not exist.");
  }

  const normalized = normalizeInput(input);
  const existing = await findProjectIdBySlug(normalized.slug);
  if (existing && existing.id !== id) {
    throw new AppError(409, "PROJECT_SLUG_CONFLICT", "A project with this slug already exists.");
  }

  assertPublishable(normalized);
  const updated = await updateProjectRecord(
    id,
    normalized,
    technologyRecords(normalized.technologies),
  );

  if (!updated) {
    throw new AppError(404, "PROJECT_NOT_FOUND", "The requested project does not exist.");
  }

  return updated;
}

export async function archiveProject(id: string) {
  const archived = await archiveProjectRecord(id);
  if (!archived) {
    throw new AppError(404, "PROJECT_NOT_FOUND", "The requested project does not exist.");
  }
  return { id, archived: true };
}

 
export async function getPublishedPortfolioProjects() {
  const { toPublicProject } = await import("./project.view");
  const projects = await listPublishedProjectRecords();
  return projects.map((project, index) => toPublicProject(project, index));
}

export async function getPublishedPortfolioProjectBySlug(slug: string) {
  const { toPublicProject } = await import("./project.view");
  const project = await getPublishedProjectRecordBySlug(slug);
  if (!project) return null;
  const published = await listPublishedProjectRecords();
  const index = published.findIndex((item) => item.id === project.id);
  return toPublicProject(project, Math.max(index, 0));
}
