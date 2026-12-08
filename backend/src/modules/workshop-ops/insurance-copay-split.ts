export interface InsuranceSplitSummary {
  insurerPayableInr: number;
  customerCopayInr: number;
}

/**
 * Splits cashless accident repair billing into insurer payout vs owner depreciation + compulsory excess.
 */
export function splitInsuranceRepairInvoice(
  metalPartsAndLaborInr: number,
  plasticRubberPartsInr: number,
  plasticDepreciationRate: number,
  compulsoryExcessInr: number
): InsuranceSplitSummary {
  if (metalPartsAndLaborInr < 0 || plasticRubberPartsInr < 0 || compulsoryExcessInr < 0) {
    throw new Error('Amounts must be non-negative');
  }
  const gross = metalPartsAndLaborInr + plasticRubberPartsInr;
  const depreciationCopay = Math.round(plasticRubberPartsInr * plasticDepreciationRate);
  const customerCopayInr = Math.min(gross, depreciationCopay + compulsoryExcessInr);
  return {
    insurerPayableInr: Math.max(0, gross - customerCopayInr),
    customerCopayInr,
  };
}
