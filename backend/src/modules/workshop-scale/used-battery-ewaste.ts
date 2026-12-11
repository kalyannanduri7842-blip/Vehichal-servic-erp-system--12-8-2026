export interface UsedBatteryEwasteInput {
  oldBatteryLogged: boolean;
  exchangeFormSigned: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Logs old battery trade-in serial before releasing new battery stock.
 */
export function verifyUsedBatteryEwaste(input: UsedBatteryEwasteInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.oldBatteryLogged) blockers.push('OLD_CORE_MISSING');
  if (!input.exchangeFormSigned) blockers.push('FORM6_UNSIGNED');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
