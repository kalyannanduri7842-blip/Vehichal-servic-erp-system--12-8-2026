export interface AcEvaporatorFlushBill {
  services: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Calculates AC antimicrobial flush beyond basic dust-blow.
 */
export function calculateAcEvaporatorFlush(units: number, customRate = 1100): AcEvaporatorFlushBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('services and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    services: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
