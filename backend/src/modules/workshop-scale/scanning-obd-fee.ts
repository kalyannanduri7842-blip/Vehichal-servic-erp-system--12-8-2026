export interface ScanningObdFeeBill {
  sessions: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices dealer-grade diagnostic scans beyond 0 complimentary checks.
 */
export function calculateScanningObdFee(units: number, customRate = 750): ScanningObdFeeBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('sessions and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = grossCharge;
  return {
    sessions: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
