export interface PaintBoothPpeInput {
  groundStrapAttached: boolean;
  respiratorChecked: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces anti-static ground strap and breathing PPE before spraying.
 */
export function verifyPaintBoothPpe(input: PaintBoothPpeInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.groundStrapAttached) blockers.push('STATIC_GROUND_MISSING');
  if (!input.respiratorChecked) blockers.push('RESPIRATOR_UNCHECKED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
