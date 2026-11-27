/**
 * Roles are scoped: a platform role applies to the whole platform, a workspace
 * role applies to ONE workspace only. Being Owner in one business grants
 * nothing in another. See docs/adr/0005-security-and-permission-model.md.
 */
export const PLATFORM_ROLES = ["platform_owner", "platform_admin", "member"] as const;
export type PlatformRole = (typeof PLATFORM_ROLES)[number];

/** Ordered from most to least privileged. */
export const WORKSPACE_ROLES = ["owner", "manager", "staff", "viewer"] as const;
export type WorkspaceRole = (typeof WORKSPACE_ROLES)[number];

export function workspaceRoleAtLeast(actual: WorkspaceRole, required: WorkspaceRole): boolean {
  return WORKSPACE_ROLES.indexOf(actual) <= WORKSPACE_ROLES.indexOf(required);
}
