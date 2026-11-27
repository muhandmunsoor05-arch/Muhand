import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { parseManifest } from "./manifest";
import { isKnownModuleId } from "./registry";

/** Guards every module.json committed to the repository. */
const modulesDir = join(import.meta.dirname, "../../../modules");
const dirs = readdirSync(modulesDir, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(modulesDir, d.name, "module.json")))
  .map((d) => d.name);

describe("repository modules", () => {
  it("has at least the education module", () => {
    expect(dirs).toContain("education");
  });

  it.each(dirs)("modules/%s/module.json is valid", (dir) => {
    const raw = JSON.parse(readFileSync(join(modulesDir, dir, "module.json"), "utf8"));
    const manifest = parseManifest(raw, `modules/${dir}/module.json`);
    if (dir !== "_template") {
      expect(manifest.id).toBe(dir);
      expect(isKnownModuleId(manifest.id)).toBe(true);
    }
  });
});
