import { withApiErrors } from "@/lib/route-handler";
import { requireAdminApi } from "@/lib/admin-auth";
import {
  archiveProjectController,
  getProjectController,
  updateProjectController,
} from "@/modules/projects/project.controller";

type RouteContext = { params: Promise<{ id: string }> };

export const GET = withApiErrors(async (_request: Request, context: RouteContext) => {
  await requireAdminApi();
  const { id } = await context.params;
  return getProjectController(id);
});

export const PATCH = withApiErrors(async (request: Request, context: RouteContext) => {
  await requireAdminApi();
  const { id } = await context.params;
  return updateProjectController(id, request);
});

export const DELETE = withApiErrors(async (_request: Request, context: RouteContext) => {
  await requireAdminApi();
  const { id } = await context.params;
  return archiveProjectController(id);
});
