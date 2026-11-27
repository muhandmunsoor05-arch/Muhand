# ADR 0003: Technology stack

- Status: Accepted
- Date: 2026-11-27

## Principles

Affordable, open source, few moving parts, one language.

## Decision

| Layer             | Choice                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Language          | TypeScript (strict) everywhere; Node.js 22 LTS                                             |
| Monorepo          | pnpm workspaces + Turborepo                                                                |
| App               | Next.js (App Router): UI, API route handlers, MCP endpoint                                 |
| Background jobs   | Worker process from the same codebase, using pg-boss (Postgres-backed, no Redis)           |
| Database          | PostgreSQL 16 (pgvector later for AI search)                                               |
| Data access       | Drizzle ORM + Drizzle Kit migrations                                                       |
| Validation        | Zod (shared by API, UI, MCP tools and module manifests)                                    |
| Auth              | Better-Auth (email/password, 2FA, passkeys, invitations)                                   |
| UI                | shadcn/ui + Tailwind, installable PWA                                                      |
| Files             | Cloudflare R2 (S3-compatible), one private prefix per workspace                            |
| AI                | Anthropic TypeScript SDK; Haiku 5.5 for bulk, Sonnet 5.5 for drafting, Opus 5.5 on request |
| Lint / format     | Biome                                                                                      |
| Tests             | Vitest                                                                                     |
| Hosting (Phase 4) | One VPS, Docker Compose: `caddy` + `app` (+ worker) + `postgres`                           |
| Backups           | Nightly per-database `pg_dump`, encrypted with age, uploaded to R2                         |

## Deferred on purpose

n8n, Metabase, Redis, a separate secrets server and microservices. Each can be
added later without re-architecture; none is needed for the MVP.

## Version notes

TypeScript is pinned to 5.9.x. TypeScript 7 (native compiler) is available but
is deferred until Next.js tooling fully supports it.
