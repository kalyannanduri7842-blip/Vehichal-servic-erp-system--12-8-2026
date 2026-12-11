export interface BayUtilizationRatioKpi {
  billedBayHours: number;
  availableBayHours: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks billed flat-rate hours vs total available shop bay hours.
 */
export function computeBayUtilizationRatio(billedBayHours: number, availableBayHours: number): BayUtilizationRatioKpi {
  if (billedBayHours < 0 || availableBayHours <= 0) {
    throw new Error('billedBayHours must be non-negative and availableBayHours strictly positive');
  }
  const ratePct = Number(((billedBayHours / availableBayHours) * 100).toFixed(2));
  return {
    billedBayHours,
    availableBayHours,
    ratePct,
    meetsTarget: ratePct >= 82,
  };
}
