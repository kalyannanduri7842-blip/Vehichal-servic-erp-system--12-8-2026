export interface SparesFillRateKpi {
  fulfilledSameDay: number;
  totalRequisitions: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures percentage of requisitions fulfilled immediately from bin.
 */
export function computeSparesFillRate(fulfilledSameDay: number, totalRequisitions: number): SparesFillRateKpi {
  if (fulfilledSameDay < 0 || totalRequisitions <= 0) {
    throw new Error('fulfilledSameDay must be non-negative and totalRequisitions strictly positive');
  }
  const ratePct = Number(((fulfilledSameDay / totalRequisitions) * 100).toFixed(2));
  return {
    fulfilledSameDay,
    totalRequisitions,
    ratePct,
    meetsTarget: ratePct >= 91,
  };
}
