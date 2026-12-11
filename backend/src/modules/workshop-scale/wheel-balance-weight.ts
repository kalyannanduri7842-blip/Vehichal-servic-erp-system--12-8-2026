export interface WheelBalanceWeightBill {
  gramsUsed: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates wheel balancing charges past 20g complimentary clip allowance.
 */
export function calculateWheelBalanceWeight(units: number, customRate = 12): WheelBalanceWeightBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('gramsUsed and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 20).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(900, grossCharge);
  return {
    gramsUsed: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
