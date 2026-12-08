export interface EstimateBreakdown {
  grossSubtotal: number;
  taxableAmount: number;
  gst18TaxAmount: number;
  grandTotalInr: number;
}

/**
 * Calculates AUTOCARE PRO job-card service estimate totals applying 18% GST after discount floor.
 */
export function computeServiceEstimate(
  laborCharge: number,
  partsCharge: number,
  consumablesCharge: number,
  discountInr = 0
): EstimateBreakdown {
  if (laborCharge < 0 || partsCharge < 0 || consumablesCharge < 0 || discountInr < 0) {
    throw new Error('Estimate amounts must be non-negative');
  }
  const grossSubtotal = Number((laborCharge + partsCharge + consumablesCharge).toFixed(2));
  const taxableAmount = Number(Math.max(0, grossSubtotal - discountInr).toFixed(2));
  const gst18TaxAmount = Number((taxableAmount * 0.18).toFixed(2));
  return {
    grossSubtotal,
    taxableAmount,
    gst18TaxAmount,
    grandTotalInr: Number((taxableAmount + gst18TaxAmount).toFixed(2)),
  };
}
