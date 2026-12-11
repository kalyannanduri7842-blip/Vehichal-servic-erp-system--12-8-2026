export interface CeramicPaintSealBill {
  panels: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices ceramic coat labor past 0 complimentary showroom prep coats.
 */
export function calculateCeramicPaintSeal(units: number, customRate = 800): CeramicPaintSealBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('panels and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(12000, grossCharge);
  return {
    panels: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
