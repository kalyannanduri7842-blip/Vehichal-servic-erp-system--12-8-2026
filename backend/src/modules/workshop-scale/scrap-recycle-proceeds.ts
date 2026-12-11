export interface ScrapRecycleProceedsSplit {
  shopToolFundInr: number;
  safetyGearFundInr: number;
  netMiscIncomeInr: number;
}

/**
 * Allocates workshop metal/oil recycling proceeds across shop tools, safety, and net.
 */
export function allocateScrapRecycleProceeds(grossAmount: number): ScrapRecycleProceedsSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const shopToolFundInr = Number((grossAmount * (40 / 100)).toFixed(2));
  const safetyGearFundInr = Number((grossAmount * (25 / 100)).toFixed(2));
  const netMiscIncomeInr = Number(Math.max(0, grossAmount - shopToolFundInr - safetyGearFundInr).toFixed(2));
  return { shopToolFundInr, safetyGearFundInr, netMiscIncomeInr };
}
