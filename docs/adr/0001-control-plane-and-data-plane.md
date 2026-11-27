# ADR 0001: Control plane and data plane

- Status: Accepted
- Date: 2026-11-27

## Context

Muhand OS is a multi-business management platform. It must manage several
independent businesses (an education agency, e-commerce stores, marketing
operations, academic projects, future ventures) from one place, while keeping
each business's data and permissions separate.

## Decision

Split the system into two layers:

1. **Control plane** (`muhand_control` database, `packages/control-plane`)
   knows _who_ may access _which_ workspace: users, sessions, the workspace
   registry, memberships and roles, enabled modules, API/MCP tokens, the
   platform audit log, KPI snapshots and AI usage. It never stores business
   records.
2. **Data plane**: one database per workspace (`ws_<slug>`), holding the
   kernel entities (projects, tasks, notes, files, activity) plus the tables
   of each enabled module. See ADR 0002.

The **central dashboard** reads only from the control plane:

- **KPI snapshots**: each workspace's modules publish aggregate numbers
  (counts, totals, percentages) on a schedule. Never raw records, never PII.
- **Cross-workspace task list**: fanned out to each workspace the user is a
  member of, using that user's permissions in that workspace, and returning
  only non-restricted fields.

A **workspace** is an instance of a business. A **module** is a capability
(Education, E-commerce, ...). Workspaces enable modules. Adding a business
creates a workspace; it never requires a code change.

## Consequences

- Strong separation: compromising one workspace's credentials does not expose
  another business.
- Cross-business reporting needs the KPI snapshot contract instead of ad-hoc
  SQL joins. This is intentional.
- Two kinds of migrations (control plane, workspace) must be managed.
