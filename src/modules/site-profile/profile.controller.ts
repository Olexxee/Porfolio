import { AppError } from "@/lib/app-error";
import { successResponse } from "@/lib/api-response";
import { profileInputSchema } from "./profile.schema";
import { getAdminProfile, updateAdminProfile } from "./profile.service";

export async function getProfileController() {
  return successResponse(await getAdminProfile());
}

export async function updateProfileController(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    throw new AppError(400, "INVALID_JSON", "Request body must contain valid JSON.");
  }
  const parsed = profileInputSchema.safeParse(body);
  if (!parsed.success) {
    throw new AppError(422, "VALIDATION_ERROR", "Profile data did not pass validation.", parsed.error.flatten());
  }
  return successResponse(await updateAdminProfile(parsed.data));
}
