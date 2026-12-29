export function isAuthorizedGithubAdmin(
  providerId: string | undefined,
  profileId: unknown,
  allowedGithubId: string | undefined,
): boolean {
  if (providerId !== "github" || !allowedGithubId || !/^[1-9]\\d*$/.test(allowedGithubId)) {
    return false;
  }

  const normalizedProfileId =
    typeof profileId === "number" && Number.isSafeInteger(profileId)
      ? String(profileId)
      : typeof profileId === "string"
        ? profileId
        : "";

  return normalizedProfileId === allowedGithubId;
}
