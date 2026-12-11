export interface HazmatCoolantDisposalBill {
  litersDisposed: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates statutory hazmat recycling surcharge past 2L base.
 */
export function calculateHazmatCoolantDisposal(units: number, customRate = 45): HazmatCoolantDisposalBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('litersDisposed and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 2).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(600, grossCharge);
  return {
    litersDisposed: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
