export interface SubletDispatchSplitSplit {
  vendorInvoiceInr: number;
  courierLogisticsInr: number;
  handlingMarginInr: number;
}

/**
 * Allocates customer sublet line items across vendor invoice, transit, and shop.
 */
export function allocateSubletDispatchSplit(grossAmount: number): SubletDispatchSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const vendorInvoiceInr = Number((grossAmount * (80 / 100)).toFixed(2));
  const courierLogisticsInr = Number((grossAmount * (5 / 100)).toFixed(2));
  const handlingMarginInr = Number(Math.max(0, grossAmount - vendorInvoiceInr - courierLogisticsInr).toFixed(2));
  return { vendorInvoiceInr, courierLogisticsInr, handlingMarginInr };
}
