export interface HydraulicLiftLocksInput {
  safetyPawlsEngaged: boolean;
  liftArmsPinned: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Prevents under-body work until lift mechanical safety pawls engage.
 */
export function verifyHydraulicLiftLocks(input: HydraulicLiftLocksInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.safetyPawlsEngaged) blockers.push('PAWLS_NOT_ENGAGED');
  if (!input.liftArmsPinned) blockers.push('LIFT_ARMS_UNPINNED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
