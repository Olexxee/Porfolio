import { withApiErrors } from "@/lib/route-handler";
import { requireAdminApi } from "@/lib/admin-auth";
import { createProjectController, listProjectsController } from "@/modules/projects/project.controller";

export const GET = withApiErrors(async () => {
  await requireAdminApi();
  return listProjectsController();
});

export const POST = withApiErrors(async (request: Request) => {
  await requireAdminApi();
  return createProjectController(request);
});
