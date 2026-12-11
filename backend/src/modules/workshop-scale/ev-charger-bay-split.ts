export interface EvChargerBaySplitSplit {
  utilityPowerInr: number;
  chargerAmortInr: number;
  serviceBayMarginInr: number;
}

/**
 * Allocates customer EV bay top-up fees into utility power cost and shop fee.
 */
export function allocateEvChargerBaySplit(grossAmount: number): EvChargerBaySplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const utilityPowerInr = Number((grossAmount * (65 / 100)).toFixed(2));
  const chargerAmortInr = Number((grossAmount * (15 / 100)).toFixed(2));
  const serviceBayMarginInr = Number(Math.max(0, grossAmount - utilityPowerInr - chargerAmortInr).toFixed(2));
  return { utilityPowerInr, chargerAmortInr, serviceBayMarginInr };
}
