import { describe, expect, it } from "vitest";
import { isAuthorizedGithubAdmin } from "./auth-policy";

describe("GitHub owner authorization policy", () => {
  it("accepts only the configured GitHub account ID", () => {
    expect(isAuthorizedGithubAdmin("github", 130187370, "130187370")).toBe(true);
    expect(isAuthorizedGithubAdmin("github", "130187370", "130187370")).toBe(true);
  });

  it("rejects a different GitHub account even when its email could match", () => {
    expect(isAuthorizedGithubAdmin("github", 42, "130187370")).toBe(false);
  });

  it("rejects non-GitHub identity providers", () => {
    expect(isAuthorizedGithubAdmin("google", 130187370, "130187370")).toBe(false);
    expect(isAuthorizedGithubAdmin(undefined, 130187370, "130187370")).toBe(false);
  });

  it("fails closed when the owner ID is missing or malformed", () => {
    expect(isAuthorizedGithubAdmin("github", 130187370, undefined)).toBe(false);
    expect(isAuthorizedGithubAdmin("github", 130187370, "")).toBe(false);
    expect(isAuthorizedGithubAdmin("github", 130187370, "olexxee")).toBe(false);
    expect(isAuthorizedGithubAdmin("github", "0130187370", "130187370")).toBe(false);
  });

  it("rejects unsafe numeric values and unexpected profile ID types", () => {
    expect(isAuthorizedGithubAdmin("github", Number.MAX_SAFE_INTEGER + 1, "9007199254740992")).toBe(false);
    expect(isAuthorizedGithubAdmin("github", null, "130187370")).toBe(false);
    expect(isAuthorizedGithubAdmin("github", {}, "130187370")).toBe(false);
  });
});
