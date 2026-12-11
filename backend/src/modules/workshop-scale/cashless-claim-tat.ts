export interface CashlessClaimTatKpi {
  day1Approved: number;
  totalClaims: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks cashless accident claims approved by surveyor within 1 day.
 */
export function computeCashlessClaimTat(day1Approved: number, totalClaims: number): CashlessClaimTatKpi {
  if (day1Approved < 0 || totalClaims <= 0) {
    throw new Error('day1Approved must be non-negative and totalClaims strictly positive');
  }
  const ratePct = Number(((day1Approved / totalClaims) * 100).toFixed(2));
  return {
    day1Approved,
    totalClaims,
    ratePct,
    meetsTarget: ratePct >= 80,
  };
}
