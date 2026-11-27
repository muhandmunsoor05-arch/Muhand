import { describe, expect, it } from "vitest";
import { InvalidWorkspaceSlugError, workspaceDbIdentifiers } from "./naming";

describe("workspaceDbIdentifiers", () => {
  it("derives database and role names from the slug", () => {
    expect(workspaceDbIdentifiers("future_education")).toEqual({
      database: "ws_future_education",
      appRole: "ws_future_education_app",
    });
  });

  it.each([
    ["uppercase", "Future"],
    ["hyphen", "future-education"],
    ["sql injection", "x; DROP DATABASE muhand_control"],
    ["leading digit", "1store"],
    ["too short", "a"],
    ["reserved", "control"],
  ])("rejects %s", (_label, slug) => {
    expect(() => workspaceDbIdentifiers(slug)).toThrow(InvalidWorkspaceSlugError);
  });
});
