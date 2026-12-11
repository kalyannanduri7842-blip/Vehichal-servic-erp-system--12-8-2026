export interface CashlessDoReleaseInput {
  insurerDoReceived: boolean;
  copaySettled: boolean;
  overrideAuthorized?: boolean;
}

/**
 * Locks repaired vehicle gate-pass until DO and copay settle.
 */
export function verifyCashlessDoRelease(input: CashlessDoReleaseInput): { cleared: boolean; blockers: string[] } {
  const blockers: string[] = [];
  if (!input.insurerDoReceived) blockers.push('INSURER_DO_PENDING');
  if (!input.copaySettled) blockers.push('COPAY_UNPAID');
  if (blockers.length === 0) return { cleared: true, blockers: [] };
  return { cleared: Boolean(input.overrideAuthorized), blockers };
}
