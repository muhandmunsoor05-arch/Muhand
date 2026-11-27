# Module guide

A module adds a capability (Education, E-commerce, ...) that any workspace can
enable. Modules never reach into other modules or other workspaces.

## Create a module

1. Copy `modules/_template` to `modules/<id>/` (`id`: lowercase, `a-z0-9_`).
2. Set `id`, `name` and `description` in `module.json`; keep `status: "planned"`
   until code exists.
3. Register the id in `packages/module-sdk/src/registry.ts`.
4. Run `pnpm test`: CI validates the manifest.

## Rules

- **Permissions** are `<id>.<resource>.<action>` with a sensitivity tier.
  Anything with personal identifiers or documents is `restricted`.
- **Every API handler and MCP tool calls the policy engine**: there is no
  unauthenticated or unscoped data access.
- **Data stays in the workspace database.** Modules get a connection to the
  current workspace only; they cannot open another workspace's database.
- **KPIs are aggregates only** (counts, sums, percentages). They are the only
  thing that reaches the central dashboard.
- **MCP tools are `read` or `draft`.** Anything with side effects (sending,
  publishing, deleting, changing money or prices) is a draft for a human to approve.
- Tables live in the module's own Postgres schema (`education.*`) inside the
  workspace database, so modules cannot collide.
