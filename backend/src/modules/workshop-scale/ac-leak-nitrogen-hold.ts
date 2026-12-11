export interface AcLeakNitrogenHoldInput {
  vacuumHoldPassed: boolean;
  uvDyeInspected: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents recharging leaking A/C loops before 20-minute vacuum hold.
 */
export function verifyAcLeakNitrogenHold(input: AcLeakNitrogenHoldInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.vacuumHoldPassed) blockers.push('VACUUM_DECAY_FAIL');
  if (!input.uvDyeInspected) blockers.push('UV_LEAK_UNCHECKED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
