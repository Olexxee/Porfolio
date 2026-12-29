import { describe, expect, it } from "vitest";
import { slugify } from "./slug";

describe("slugify", () => {
  it("normalizes spaces and punctuation", () => {
    expect(slugify("Logistic Hub: Multi-Leg Routing")).toBe("logistic-hub-multi-leg-routing");
  });

  it("normalizes accented characters", () => {
    expect(slugify("Café & Résumé")).toBe("cafe-resume");
  });

  it("returns an empty string for punctuation-only input", () => {
    expect(slugify("!!!")).toBe("");
  });
});
