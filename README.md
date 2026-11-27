# Muhand OS

A multi-business management platform: independent, isolated workspaces for
each business on shared platform infrastructure, pluggable modules, a central
dashboard, and Claude AI integration with strict per-workspace access control.

> **Status: Phase 0 (foundation).** Repository skeleton, decision records, dev
> infrastructure and CI. No business features yet. See [docs/roadmap.md](docs/roadmap.md).

## Architecture in one picture

```
Browser / PWA ─► Muhand OS app (Next.js) ◄─ Claude via MCP (one workspace per token)
                  │ policy engine · central dashboard · worker
        ┌─────────┴───────────┐
  Control-plane DB        Workspace DBs (one per business)
  users, roles,           ws_future_education  (restricted tier)
  workspaces, tokens,     ws_<store>, ws_<...> (future)
  audit, KPI snapshots
```

- Decision records: [docs/adr](docs/adr)
- Adding modules: [docs/module-guide.md](docs/module-guide.md)

## Layout

```
apps/platform/            Next.js app (UI, API, MCP endpoint) + worker entry
packages/control-plane/   users, workspaces, roles, tokens, audit, KPIs
packages/workspace-runtime/ per-workspace DB provisioning, routing, migrations
packages/kernel/          projects, tasks, notes, files, activity
packages/policy/          roles, permissions, sensitivity tiers, redaction
packages/ai/              Claude client, model routing, budgets
packages/module-sdk/      module.json contract + validation
packages/ui/              shared components
modules/education/        Education Agency (MVP module, Phase 2)
modules/_template/        scaffold for future modules
infra/                    Docker Compose, Postgres init
scripts/                  dev tooling
```

## Development

Requirements: Node.js 22+, pnpm 10, and either Docker or local PostgreSQL 16.

```bash
pnpm install
cp .env.example .env
```

Start PostgreSQL with Docker:

```bash
docker compose -f infra/docker-compose.dev.yml --env-file .env up -d
```

…or without Docker (uses the local PostgreSQL 16 binaries, data in `.local/pg`):

```bash
pnpm db:dev:start
```

Run the app and checks:

```bash
pnpm dev          # http://localhost:3000, health at /api/health
pnpm check        # lint + typecheck + tests
pnpm build
```
