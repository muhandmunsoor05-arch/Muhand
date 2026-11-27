/**
 * Kernel entities installed in EVERY workspace database (Phase 1):
 * projects, tasks, notes, files, activity_events.
 *
 * Modules reference these instead of re-inventing them, so tasks, files and
 * search behave identically across businesses.
 */
export const KERNEL_ENTITIES = ["projects", "tasks", "notes", "files", "activity_events"] as const;
export type KernelEntity = (typeof KERNEL_ENTITIES)[number];
