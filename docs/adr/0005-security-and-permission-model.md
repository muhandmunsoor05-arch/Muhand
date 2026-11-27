# ADR 0005: Security and permission model

- Status: Accepted
- Date: 2026-11-27

## Roles

- **Platform roles**: `platform_owner`, `platform_admin`, `member`.
- **Workspace roles** (per workspace; no inheritance across workspaces):
  `owner` > `manager` > `staff` > `viewer`.
- **Module permissions**: declared in each `module.json`, granted to roles per
  workspace (e.g. `education.documents.read`).
- **Record-level rules** where a module needs them, enforced with row-level
  security inside the workspace database (e.g. Education: `staff` see only
  students assigned to them).

## Sensitivity tiers

| Tier         | Examples                                             | Handling                                                                                                                       |
| ------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| normal       | tasks, universities, programmes                      | role and permission checks                                                                                                     |
| confidential | commission rates, revenue                            | hidden from `viewer`; excluded from KPI drill-downs                                                                            |
| restricted   | passport/ID numbers, transcripts, uploaded documents | field-level encryption, private storage prefix, short-lived signed URLs, every access audited, masked for AI unless `pii:read` |

## Layers of isolation

1. Separate database and login role per workspace (ADR 0002).
2. Policy engine (`packages/policy`) checks every API and MCP call.
3. Sensitivity tiers as above.
4. Separate private storage prefix per workspace.

## Platform controls

- 2FA mandatory for workspace owners and managers; passkeys supported.
- Append-only audit log (who, what, which workspace, which records, via UI/API/AI).
- Secrets only in environment variables on the server; never in git
  (`.gitignore` blocks `.env*`, keys and backups).
- Per-workspace credentials encrypted at rest with `MASTER_ENCRYPTION_KEY`.
- Database listens on localhost only; admin access over Tailscale (Phase 4).
- Data-protection support: consent and retention fields on personal records,
  per-person export and deletion.
- Nightly encrypted per-database backups; restore tested before go-live.
