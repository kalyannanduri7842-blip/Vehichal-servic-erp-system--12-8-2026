export interface HybridCoolantBleedInput {
  inverterLoopBled: boolean;
  pumpFlowVerified: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Ensures inverter thermal loop is air-free prior to road testing.
 */
export function verifyHybridCoolantBleed(input: HybridCoolantBleedInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.inverterLoopBled) blockers.push('AIR_LOCK_IN_LOOP');
  if (!input.pumpFlowVerified) blockers.push('PUMP_CAVITATION');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
