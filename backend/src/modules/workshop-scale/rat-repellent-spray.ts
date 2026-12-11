export interface RatRepellentSprayBill {
  applications: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Bills non-toxic bitterant wire-loom spray application per job card.
 */
export function calculateRatRepellentSpray(units: number, customRate = 850): RatRepellentSprayBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('applications and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    applications: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
