import { describe, expect, it } from "vitest";
import { workspaceRoleAtLeast } from "./roles";
import { maxSensitivity } from "./sensitivity";

describe("workspaceRoleAtLeast", () => {
  it("ranks owner above everyone", () => {
    expect(workspaceRoleAtLeast("owner", "viewer")).toBe(true);
    expect(workspaceRoleAtLeast("owner", "owner")).toBe(true);
  });
  it("does not let staff act as manager", () => {
    expect(workspaceRoleAtLeast("staff", "manager")).toBe(false);
  });
});

describe("maxSensitivity", () => {
  it("returns the strictest tier", () => {
    expect(maxSensitivity(["normal", "restricted", "confidential"])).toBe("restricted");
    expect(maxSensitivity([])).toBe("normal");
  });
});
