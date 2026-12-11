export interface HeadlightRestorationBill {
  lamps: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices pair-of-lamps sanding and UV clearcoat application.
 */
export function calculateHeadlightRestoration(units: number, customRate = 700): HeadlightRestorationBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('lamps and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(1600, grossCharge);
  return {
    lamps: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
