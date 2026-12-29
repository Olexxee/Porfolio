import { AppError } from "@/lib/app-error";
import type { ProjectInput } from "./project.types";

export function assertPublishable(input: ProjectInput) {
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

  if (input.status !== "COMPLETED" && !input.currentLimitations?.trim()) {
    throw new AppError(
      422,
      "PUBLISH_LIMITATIONS_REQUIRED",
      "In-progress and experimental projects must disclose their current limitations.",
    );
  }
}
