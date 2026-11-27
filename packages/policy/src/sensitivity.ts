/**
 * Data sensitivity tiers. Higher tiers get stricter handling:
 * - normal:       standard access control
 * - confidential: business-sensitive (finances, commissions); hidden from Viewer
 * - restricted:   personal identifiers and documents (passports, transcripts);
 *                 field-level encryption, masked for AI unless `pii:read`,
 *                 every access audited
 */
export const SENSITIVITY_TIERS = ["normal", "confidential", "restricted"] as const;
export type Sensitivity = (typeof SENSITIVITY_TIERS)[number];

export function sensitivityRank(tier: Sensitivity): number {
  return SENSITIVITY_TIERS.indexOf(tier);
}

export function maxSensitivity(tiers: readonly Sensitivity[]): Sensitivity {
  return tiers.reduce<Sensitivity>((max, t) => (sensitivityRank(t) > sensitivityRank(max) ? t : max), "normal");
}
