# ADR 0004: Module contract (`module.json`)

- Status: Accepted
- Date: 2026-11-27

## Decision

Every module lives in `modules/<id>/` and ships a `module.json`, validated by
`packages/module-sdk` (`parseManifest`). CI fails if any committed manifest is
invalid.

A manifest declares: `id`, `name`, `version`, `description`, `status`
(`active` | `planned`), `permissions`, `navigation`, `kpis`, `mcpTools`, `jobs`.

Rules enforced by the schema:

- Permission keys are `<module>.<resource>.<action>` and must start with the
  module id. Each has a sensitivity tier (`normal` | `confidential` | `restricted`).
- Navigation items, KPIs and MCP tools must reference declared permissions.
- KPI keys and MCP tool names are namespaced by the module id.
- MCP tools have `access: "read" | "draft"` only. There is no write, send or
  delete access for AI (ADR 0006).
- `planned` modules may not declare MCP tools or jobs.

Module ids are registered in `packages/module-sdk/src/registry.ts`:

| Id                                         | Status                       |
| ------------------------------------------ | ---------------------------- |
| `education`                                | MVP (implemented in Phase 2) |
| `ecommerce`, `marketing`, `academic`, `bi` | Reserved, not implemented    |

## Consequences

New capabilities are added by creating a module from `modules/_template`, not
by changing the platform. Reserved ids stop namespace collisions before those
modules exist.
