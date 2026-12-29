import { requireAdminApi } from "@/lib/admin-auth";
import { withApiErrors } from "@/lib/route-handler";
import { getProfileController, updateProfileController } from "@/modules/site-profile/profile.controller";

export const GET = withApiErrors(async () => {
  await requireAdminApi();
  return getProfileController();
});

export const PATCH = withApiErrors(async (request: Request) => {
  await requireAdminApi();
  return updateProfileController(request);
});
