# Muhand OS: notes for Claude

Multi-business management platform. Read `docs/adr/` before architectural work
and `docs/roadmap.md` for the current phase.

## Non-negotiable rules

- Never query across workspaces. Business data lives in per-workspace
  databases (`ws_<slug>`); the control plane holds no business records.
- Every API handler and MCP tool goes through `packages/policy`.
- MCP tools are `read` or `draft` only. No send, publish or delete for AI.
- Restricted data (passport/ID numbers, documents) is never logged, never put
  in KPI snapshots, and is masked for AI without `pii:read`.
- Workspace slugs are validated via `workspace-runtime` before use in DDL.
- Do not install, purchase, deploy or touch real data without the owner's
  explicit approval for that phase.

## Commands

- `pnpm check`: lint, typecheck and tests (run before every commit)
- `pnpm build`
- `pnpm db:dev:start` / `pnpm db:dev:stop`: local Postgres without Docker

## Conventions

TypeScript strict, Zod for validation, Biome formatting, Vitest tests next to
the source (`*.test.ts`). Workspace packages are consumed as TS source.
