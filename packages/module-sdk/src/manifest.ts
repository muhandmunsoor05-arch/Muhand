import { z } from "zod";

/**
 * The module contract. Every module ships a `module.json` that declares what
 * it adds to a workspace. The platform reads it to run migrations, register
 * permissions, build navigation, collect KPIs and expose MCP tools.
 *
 * Security rules are encoded in the schema itself, so an invalid module
 * cannot be registered:
 *  - permission keys are namespaced by the module id
 *  - every nav item / KPI / MCP tool must reference a declared permission
 *  - MCP tools may only `read` or create `draft`s; AI never gets direct
 *    write/send/delete access (see docs/adr/0006-claude-ai-access-model.md)
 */

const ID = /^[a-z][a-z0-9_]{1,29}$/;
const SEMVER = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

export const sensitivitySchema = z.enum(["normal", "confidential", "restricted"]);

export const permissionSchema = z.object({
  key: z.string().regex(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*){2}$/, "use <module>.<resource>.<action>"),
  description: z.string().min(1),
  sensitivity: sensitivitySchema.default("normal"),
});

export const navItemSchema = z.object({
  label: z.string().min(1),
  path: z.string().regex(/^\/[a-z0-9\-/[\]]*$/, "must be a lowercase path starting with /"),
  permission: z.string(),
});

export const kpiSchema = z.object({
  key: z.string().regex(/^[a-z][a-z0-9_]*\.[a-z][a-z0-9_]*$/),
  label: z.string().min(1),
  unit: z.enum(["count", "currency", "percent", "days"]),
  permission: z.string(),
});

export const mcpToolSchema = z.object({
  name: z.string().regex(/^[a-z][a-z0-9_]*$/),
  description: z.string().min(10),
  /** AI may read, or create drafts that a human approves. Nothing else. */
  access: z.enum(["read", "draft"]),
  permission: z.string(),
});

export const jobSchema = z.object({
  name: z.string().regex(/^[a-z][a-z0-9_]*$/),
  description: z.string().min(1),
  /** Cron expression (UTC). Omit for on-demand jobs. */
  schedule: z.string().optional(),
});

export const moduleManifestSchema = z
  .object({
    id: z.string().regex(ID),
    name: z.string().min(1),
    version: z.string().regex(SEMVER),
    description: z.string().min(1),
    /** `active` modules have code; `planned` ones only reserve the contract. */
    status: z.enum(["active", "planned"]),
    permissions: z.array(permissionSchema).default([]),
    navigation: z.array(navItemSchema).default([]),
    kpis: z.array(kpiSchema).default([]),
    mcpTools: z.array(mcpToolSchema).default([]),
    jobs: z.array(jobSchema).default([]),
  })
  .superRefine((m, ctx) => {
    const declared = new Set<string>();
    m.permissions.forEach((p, i) => {
      if (!p.key.startsWith(`${m.id}.`)) {
        ctx.addIssue({
          code: "custom",
          path: ["permissions", i, "key"],
          message: `permission must be namespaced with "${m.id}."`,
        });
      }
      if (declared.has(p.key)) {
        ctx.addIssue({ code: "custom", path: ["permissions", i, "key"], message: "duplicate permission" });
      }
      declared.add(p.key);
    });

    const checkRef = (section: "navigation" | "kpis" | "mcpTools", i: number, perm: string) => {
      if (!declared.has(perm)) {
        ctx.addIssue({
          code: "custom",
          path: [section, i, "permission"],
          message: `references undeclared permission "${perm}"`,
        });
      }
    };
    m.navigation.forEach((n, i) => {
      checkRef("navigation", i, n.permission);
    });
    m.kpis.forEach((k, i) => {
      checkRef("kpis", i, k.permission);
      if (!k.key.startsWith(`${m.id}.`)) {
        ctx.addIssue({ code: "custom", path: ["kpis", i, "key"], message: `KPI must be namespaced with "${m.id}."` });
      }
    });
    m.mcpTools.forEach((t, i) => {
      checkRef("mcpTools", i, t.permission);
      if (!t.name.startsWith(`${m.id}_`)) {
        ctx.addIssue({ code: "custom", path: ["mcpTools", i, "name"], message: `tool must be prefixed "${m.id}_"` });
      }
    });

    if (m.status === "planned" && (m.mcpTools.length > 0 || m.jobs.length > 0)) {
      ctx.addIssue({
        code: "custom",
        path: ["status"],
        message: "planned modules may not declare MCP tools or jobs until implemented",
      });
    }
  });

export type ModuleManifest = z.infer<typeof moduleManifestSchema>;
export type ModuleManifestInput = z.input<typeof moduleManifestSchema>;

export class InvalidManifestError extends Error {
  constructor(
    public readonly source: string,
    public readonly issues: z.core.$ZodIssue[],
  ) {
    super(
      `Invalid module manifest (${source}):\n${issues
        .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
        .join("\n")}`,
    );
    this.name = "InvalidManifestError";
  }
}

export function parseManifest(input: unknown, source = "module.json"): ModuleManifest {
  const result = moduleManifestSchema.safeParse(input);
  if (!result.success) throw new InvalidManifestError(source, result.error.issues);
  return result.data;
}
