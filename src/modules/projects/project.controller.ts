import { AppError } from "@/lib/app-error";
import { successResponse } from "@/lib/api-response";
import { projectInputSchema } from "./project.schema";
import {
  archiveProject,
  createProject,
  getAdminProject,
  listAdminProjects,
  updateProject,
} from "./project.service";

async function parseProjectBody(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new AppError(400, "INVALID_JSON", "Request body must contain valid JSON.");
  }

  const parsed = projectInputSchema.safeParse(body);
  if (!parsed.success) {
    throw new AppError(
      422,
      "VALIDATION_ERROR",
      "Project data did not pass validation.",
      parsed.error.flatten(),
    );
  }

  return parsed.data;
}

export async function listProjectsController() {
  return successResponse(await listAdminProjects());
}

export async function getProjectController(id: string) {
  const project = await getAdminProject(id);
  if (!project) {
    throw new AppError(404, "PROJECT_NOT_FOUND", "The requested project does not exist.");
  }
  return successResponse(project);
}

export async function createProjectController(request: Request) {
  const project = await createProject(await parseProjectBody(request));
  return successResponse(project, 201);
}

export async function updateProjectController(id: string, request: Request) {
  const project = await updateProject(id, await parseProjectBody(request));
  return successResponse(project);
}

export async function archiveProjectController(id: string) {
  return successResponse(await archiveProject(id));
}
