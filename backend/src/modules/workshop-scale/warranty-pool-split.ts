export interface WarrantyPoolSplitSplit {
  oemRecoverableInr: number;
  vendorPartCreditInr: number;
  dealerAbsorptionInr: number;
}

/**
 * Allocates warranty repair costs between OEM reimbursement and shop reserve.
 */
export function allocateWarrantyPoolSplit(grossAmount: number): WarrantyPoolSplitSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const oemRecoverableInr = Number((grossAmount * (75 / 100)).toFixed(2));
  const vendorPartCreditInr = Number((grossAmount * (15 / 100)).toFixed(2));
  const dealerAbsorptionInr = Number(Math.max(0, grossAmount - oemRecoverableInr - vendorPartCreditInr).toFixed(2));
  return { oemRecoverableInr, vendorPartCreditInr, dealerAbsorptionInr };
}
