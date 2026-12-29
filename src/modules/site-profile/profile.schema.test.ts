import { describe, expect, it } from "vitest";
import { profileInputSchema } from "./profile.schema";

const validProfile = {
  displayName: "Olexxee",
  roleTitle: "Backend-focused Software Engineer",
  headline: "I build systems that make complex work reliable.",
  introduction: "I work across backend architecture and product interfaces.",
  aboutMarkdown: "My work centres on engineering systems and explicit boundaries.",
  contactEmail: "",
  resumeUrl: "",
  socialLinks: [
    { label: "GitHub", url: "https://github.com/Olexxee", isVisible: true },
  ],
};

describe("profile input schema", () => {
  it("accepts valid profile content", () => {
    expect(profileInputSchema.safeParse(validProfile).success).toBe(true);
  });

  it("rejects duplicate social link labels regardless of case", () => {
    const result = profileInputSchema.safeParse({
      ...validProfile,
      socialLinks: [
        ...validProfile.socialLinks,
        { label: "github", url: "https://github.com/example", isVisible: true },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid public email addresses", () => {
    expect(profileInputSchema.safeParse({ ...validProfile, contactEmail: "not-an-email" }).success).toBe(false);
  });
});
