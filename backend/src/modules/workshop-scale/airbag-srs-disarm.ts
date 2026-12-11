export interface AirbagSrsDisarmInput {
  batteryNegDisconnected: boolean;
  srsDisarmWaitDone: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Enforces battery negative disconnect & wait before steering trim jobs.
 */
export function verifyAirbagSrsDisarm(input: AirbagSrsDisarmInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.batteryNegDisconnected) blockers.push('BATTERY_CONNECTED');
  if (!input.srsDisarmWaitDone) blockers.push('SRS_CAPACITOR_ACTIVE');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
