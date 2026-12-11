export interface DrainPlugDoublecheckInput {
  drainPlugTorqued: boolean;
  oilDipstickVerified: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents dry-sump engine lockups via verified torque paint witness mark.
 */
export function verifyDrainPlugDoublecheck(input: DrainPlugDoublecheckInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.drainPlugTorqued) blockers.push('DRAIN_PLUG_UNMARKED');
  if (!input.oilDipstickVerified) blockers.push('DIPSTICK_NOT_VERIFIED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
