/**
 * Control plane.
 *
 * Knows WHO can access WHICH workspace. It never stores business records.
 * Owns (Phase 1): users, sessions, workspaces registry, workspace_members,
 * workspace_modules, api_tokens, audit_events, kpi_snapshots, ai_usage.
 *
 * See docs/adr/0001-control-plane-and-data-plane.md.
 */
export const CONTROL_PLANE_SCHEMA_VERSION = 0;
