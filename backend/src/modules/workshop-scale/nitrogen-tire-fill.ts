export interface NitrogenTireFillBill {
  tyres: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates nitrogen tyre service fees past 0 included fills.
 */
export function calculateNitrogenTireFill(units: number, customRate = 100): NitrogenTireFillBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('tyres and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(500, grossCharge);
  return {
    tyres: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
