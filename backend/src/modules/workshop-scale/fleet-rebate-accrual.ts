export interface FleetRebateAccrualSplit {
  annualRebatePoolInr: number;
  advisorSpiffInr: number;
  netAccountRevInr: number;
}

/**
 * Splits corporate contract billing across rebate accrual, advisor, and net.
 */
export function allocateFleetRebateAccrual(grossAmount: number): FleetRebateAccrualSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const annualRebatePoolInr = Number((grossAmount * (8 / 100)).toFixed(2));
  const advisorSpiffInr = Number((grossAmount * (4 / 100)).toFixed(2));
  const netAccountRevInr = Number(Math.max(0, grossAmount - annualRebatePoolInr - advisorSpiffInr).toFixed(2));
  return { annualRebatePoolInr, advisorSpiffInr, netAccountRevInr };
}
