# ADR 0002: One PostgreSQL database per workspace

- Status: Accepted
- Date: 2026-11-27

## Context

Sensitive business data (student passports, transcripts, commissions) must be
separated by more than an application-level filter. Operating costs and
complexity must stay low for a single operator.

## Options considered

| Option                                 | Isolation                                         | Ops cost | Cross-workspace reporting |
| -------------------------------------- | ------------------------------------------------- | -------- | ------------------------- |
| Shared tables + row-level security     | Medium (one bug or misconfigured policy can leak) | Lowest   | Easy                      |
| Schema per workspace                   | Medium-high                                       | Low      | Medium                    |
| **Database per workspace, one server** | **High (separate DB + login role)**               | **Low**  | Via KPI snapshots         |
| Server per workspace                   | Highest                                           | High     | Hard                      |

## Decision

- Each workspace gets its own database `ws_<slug>` and its own login role
  `ws_<slug>_app`, which has `CONNECT` on that database only.
  `PUBLIC` connect is revoked on every database.
- All workspace databases start on **one PostgreSQL 16 server** (cheap, one
  thing to operate).
- The control plane stores each workspace's connection string (credentials
  encrypted with `MASTER_ENCRYPTION_KEY`). A workspace can therefore move to a
  dedicated server or managed Postgres later without code changes.
- A separate provisioner credential (`PROVISIONER_DATABASE_URL`) is the only
  one allowed to `CREATE DATABASE` / `CREATE ROLE`. Request handlers never use it.
- Slugs are validated strictly (`packages/workspace-runtime/src/naming.ts`)
  because they are interpolated into DDL.
- Backups are taken **per database**, so one workspace can be restored alone.
- Inside a workspace database, row-level security is still used where a
  module needs record-level rules (e.g. counsellors see only their students).

## Consequences

- Migrations run once per workspace (`migrate-all` script, Phase 1).
- Connection pools are per workspace; fine for the expected tens of
  workspaces. Revisit (pgBouncer) if this grows past ~50 active workspaces.
