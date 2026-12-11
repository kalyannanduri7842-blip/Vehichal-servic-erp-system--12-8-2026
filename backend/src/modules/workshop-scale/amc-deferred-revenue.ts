export interface AmcDeferredRevenueSplit {
  serviceVisitReserveInr: number;
  rsaCoveragePoolInr: number;
  deferredMarginInr: number;
}

/**
 * Allocates prepaid AMC package fees across scheduled visit reserves and profit.
 */
export function allocateAmcDeferredRevenue(grossAmount: number): AmcDeferredRevenueSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const serviceVisitReserveInr = Number((grossAmount * (60 / 100)).toFixed(2));
  const rsaCoveragePoolInr = Number((grossAmount * (15 / 100)).toFixed(2));
  const deferredMarginInr = Number(Math.max(0, grossAmount - serviceVisitReserveInr - rsaCoveragePoolInr).toFixed(2));
  return { serviceVisitReserveInr, rsaCoveragePoolInr, deferredMarginInr };
}
