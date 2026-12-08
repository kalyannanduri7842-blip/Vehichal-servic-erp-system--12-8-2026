export interface EstimateVarianceDecision {
  varianceInr: number;
  variancePct: number;
  requiresCustomerReapproval: boolean;
}

/**
 * Checks whether supplementary estimate overrun exceeds 10% or INR 1500 consent threshold.
 */
export function evaluateEstimateOverrun(
  approvedBaselineInr: number,
  proposedRevisedInr: number
): EstimateVarianceDecision {
  if (approvedBaselineInr <= 0 || proposedRevisedInr < 0) {
    throw new Error('Invalid baseline or revised estimate amount');
  }
  const varianceInr = Number((proposedRevisedInr - approvedBaselineInr).toFixed(2));
  const variancePct = Number(((varianceInr / approvedBaselineInr) * 100).toFixed(2));
  const requiresCustomerReapproval = varianceInr > 1500 || variancePct > 10;
  return { varianceInr, variancePct, requiresCustomerReapproval };
}
