export interface JobcardRevenueSplitSplit {
  partsWholesaleInr: number;
  techLaborPoolInr: number;
  workshopMarginInr: number;
}

/**
 * Splits closed repair order revenue into parts wholesale cost, tech labor, and margin.
 */
export function allocateJobcardRevenueSplit(grossAmount: number): JobcardRevenueSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const partsWholesaleInr = Number((grossAmount * (48 / 100)).toFixed(2));
  const techLaborPoolInr = Number((grossAmount * (22 / 100)).toFixed(2));
  const workshopMarginInr = Number(Math.max(0, grossAmount - partsWholesaleInr - techLaborPoolInr).toFixed(2));
  return { partsWholesaleInr, techLaborPoolInr, workshopMarginInr };
}
