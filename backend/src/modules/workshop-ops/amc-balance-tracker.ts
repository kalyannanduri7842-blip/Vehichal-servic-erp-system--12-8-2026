export interface AmcContractState {
  active: boolean;
  remainingFreeServices: number;
  expiresAtIso: string;
}

/**
 * Validates Annual Maintenance Contract visit entitlement prior to applying zero-labor waiver.
 */
export function redeemAmcServiceVisit(
  contract: AmcContractState,
  visitDateIso: string
): { covered: boolean; updatedRemainingVisits: number } {
  const visitTs = Date.parse(visitDateIso);
  const expTs = Date.parse(contract.expiresAtIso);
  if (Number.isNaN(visitTs) || Number.isNaN(expTs)) throw new Error('Invalid AMC date');
  if (!contract.active || visitTs > expTs || contract.remainingFreeServices <= 0) {
    return { covered: false, updatedRemainingVisits: contract.remainingFreeServices };
  }
  return { covered: true, updatedRemainingVisits: contract.remainingFreeServices - 1 };
}
