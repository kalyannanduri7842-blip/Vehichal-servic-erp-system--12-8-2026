export interface OemWarrantyRecoveryKpi {
  approvedClaims: number;
  submittedClaims: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures submitted OEM warranty claims paid without rejection.
 */
export function computeOemWarrantyRecovery(approvedClaims: number, submittedClaims: number): OemWarrantyRecoveryKpi {
  if (approvedClaims < 0 || submittedClaims <= 0) {
    throw new Error('approvedClaims must be non-negative and submittedClaims strictly positive');
  }
  const ratePct = Number(((approvedClaims / submittedClaims) * 100).toFixed(2));
  return {
    approvedClaims,
    submittedClaims,
    ratePct,
    meetsTarget: ratePct >= 95,
  };
}
