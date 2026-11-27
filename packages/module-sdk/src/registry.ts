/**
 * Module IDs known to the platform. Only `education` is being implemented in
 * the MVP; the others are reserved so their contract, permission namespace
 * and database schema names cannot be taken by something else.
 */
export const KNOWN_MODULES = {
  education: { status: "mvp", phase: 2 },
  ecommerce: { status: "reserved", phase: null },
  marketing: { status: "reserved", phase: null },
  academic: { status: "reserved", phase: null },
  bi: { status: "reserved", phase: null },
} as const;

export type KnownModuleId = keyof typeof KNOWN_MODULES;

export function isKnownModuleId(id: string): id is KnownModuleId {
  return Object.hasOwn(KNOWN_MODULES, id);
}
