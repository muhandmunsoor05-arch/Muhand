# Module template

Copy this folder to `modules/<id>/`, rename the `id`, then register the id in
`packages/module-sdk/src/registry.ts`. Planned layout once implemented:

```
module.json      # the contract (validated in CI)
schema/          # Drizzle table definitions (workspace database)
migrations/      # generated SQL migrations
api/             # route handlers; must call the policy engine
ui/              # pages and dashboard widgets
mcp-tools/       # Claude tools (read / draft only)
jobs/            # background jobs (pg-boss)
kpis/            # aggregate-only KPI producers for the central dashboard
tests/
```

See `docs/module-guide.md`.
