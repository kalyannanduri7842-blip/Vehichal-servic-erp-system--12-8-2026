export interface ExtendedWarrantyFeeSplit {
  underwriterPremiumInr: number;
  dealerCommissionInr: number;
  gstRemittanceInr: number;
}

/**
 * Allocates extended warranty sales across underwriter, dealer cut, and GST.
 */
export function allocateExtendedWarrantyFee(grossAmount: number): ExtendedWarrantyFeeSplit {
  if (!Number.isFinite(grossAmount) || grossAmount < 0) {
    throw new Error('grossAmount must be non-negative');
  }
  const underwriterPremiumInr = Number((grossAmount * (68 / 100)).toFixed(2));
  const dealerCommissionInr = Number((grossAmount * (14 / 100)).toFixed(2));
  const gstRemittanceInr = Number(Math.max(0, grossAmount - underwriterPremiumInr - dealerCommissionInr).toFixed(2));
  return { underwriterPremiumInr, dealerCommissionInr, gstRemittanceInr };
}
