export interface SunroofDrainCleanBill {
  tracks: number;
  billableUnits: number;
  grossCharge: number;
  netPayable: number;
}

/**
 * Prices compressed-air drain clearing and PTFE seal lubrication.
 */
export function calculateSunroofDrainClean(units: number, customRate = 600): SunroofDrainCleanBill {
  if (!Number.isFinite(units) || units < 0 || customRate < 0) {
    throw new Error('tracks and rate must be non-negative');
  }
  const billableUnits = Number(Math.max(0, units - 0).toFixed(2));
  const grossCharge = Number((billableUnits * customRate * (1 + 18 / 100)).toFixed(2));
  const cappedTotal = Math.min(1200, grossCharge);
  return {
    tracks: units,
    billableUnits,
    grossCharge,
    netPayable: Number(cappedTotal.toFixed(2)),
  };
}
