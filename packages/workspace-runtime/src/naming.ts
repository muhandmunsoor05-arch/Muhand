/**
 * Every workspace gets its own PostgreSQL database and its own login role.
 * Names are derived deterministically from the workspace slug and validated
 * strictly, because they are interpolated into DDL (CREATE DATABASE/ROLE),
 * which cannot use bind parameters.
 */
const SLUG_PATTERN = /^[a-z][a-z0-9_]{1,39}$/;

/** Slugs that would collide with platform-owned databases or roles. */
const RESERVED_SLUGS = new Set(["control", "postgres", "template0", "template1", "admin", "platform"]);

export class InvalidWorkspaceSlugError extends Error {
  constructor(slug: string, reason: string) {
    super(`Invalid workspace slug "${slug}": ${reason}`);
    this.name = "InvalidWorkspaceSlugError";
  }
}

export function assertValidWorkspaceSlug(slug: string): void {
  if (!SLUG_PATTERN.test(slug)) {
    throw new InvalidWorkspaceSlugError(
      slug,
      "must be 2-40 chars, start with a letter, and contain only a-z, 0-9 and _",
    );
  }
  if (RESERVED_SLUGS.has(slug)) {
    throw new InvalidWorkspaceSlugError(slug, "is reserved");
  }
}

export interface WorkspaceDbIdentifiers {
  database: string;
  /** Role used by the app for this workspace; owns no other database. */
  appRole: string;
}

export function workspaceDbIdentifiers(slug: string): WorkspaceDbIdentifiers {
  assertValidWorkspaceSlug(slug);
  return { database: `ws_${slug}`, appRole: `ws_${slug}_app` };
}
