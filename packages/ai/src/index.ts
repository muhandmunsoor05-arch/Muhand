/**
 * Claude integration (Phase 3).
 *
 * Every AI call is bound to exactly one workspace, goes through the policy
 * engine, is budget-checked and is recorded in the audit log.
 * See docs/adr/0006-claude-ai-access-model.md.
 */
export const AI_MODEL_ROUTES = {
  /** High-volume extraction, classification, tagging. */
  bulk: "claude-haiku-5-5",
  /** Drafting, summarising, everyday assistance. */
  standard: "claude-sonnet-5-5",
  /** Complex reasoning, on explicit request only. */
  deep: "claude-opus-5-5",
} as const;
export type AiRoute = keyof typeof AI_MODEL_ROUTES;
