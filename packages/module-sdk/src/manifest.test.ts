import { describe, expect, it } from "vitest";
import { InvalidManifestError, type ModuleManifestInput, parseManifest } from "./manifest";

const base = (): ModuleManifestInput => ({
  id: "education",
  name: "Education Agency",
  version: "0.1.0",
  description: "Student CRM",
  status: "active",
  permissions: [
    { key: "education.students.read", description: "Read students" },
    { key: "education.documents.read", description: "Read documents", sensitivity: "restricted" },
  ],
  navigation: [{ label: "Students", path: "/students", permission: "education.students.read" }],
  kpis: [
    { key: "education.active_leads", label: "Active leads", unit: "count", permission: "education.students.read" },
  ],
  mcpTools: [
    {
      name: "education_get_student",
      description: "Fetch a student summary by id",
      access: "read",
      permission: "education.students.read",
    },
  ],
});

describe("parseManifest", () => {
  it("accepts a valid manifest and applies defaults", () => {
    const m = parseManifest(base());
    expect(m.jobs).toEqual([]);
    expect(m.permissions[0]?.sensitivity).toBe("normal");
  });

  it("rejects permissions outside the module namespace", () => {
    const m = base();
    m.permissions = [{ key: "ecommerce.orders.read", description: "x" }];
    m.navigation = [];
    m.kpis = [];
    m.mcpTools = [];
    expect(() => parseManifest(m)).toThrow(/namespaced/);
  });

  it("rejects references to undeclared permissions", () => {
    const m = base();
    m.navigation = [{ label: "Secret", path: "/secret", permission: "education.secret.read" }];
    expect(() => parseManifest(m)).toThrow(/undeclared permission/);
  });

  it("never allows AI tools with write access", () => {
    const m = base();
    // biome-ignore lint/suspicious/noExplicitAny: deliberately invalid input
    (m.mcpTools as any)[0].access = "write";
    expect(() => parseManifest(m)).toThrow(InvalidManifestError);
  });

  it("forbids tools and jobs on planned modules", () => {
    const m = base();
    m.status = "planned";
    expect(() => parseManifest(m)).toThrow(/planned modules/);
  });
});
