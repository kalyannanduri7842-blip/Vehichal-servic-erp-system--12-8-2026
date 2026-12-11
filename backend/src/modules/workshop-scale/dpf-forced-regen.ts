export interface DpfForcedRegenBill {
  cycles: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills stationary soot burn-off labor plus 18% GST.
 */
export function calculateDpfForcedRegen(units: number, customRate = 1600): DpfForcedRegenBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('cycles and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    cycles: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
