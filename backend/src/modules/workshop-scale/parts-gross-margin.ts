export interface PartsGrossMarginKpi {
  partsGrossProfit: number;
  partsRevenue: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks gross profit % achieved across billed parts revenue.
 */
export function computePartsGrossMargin(partsGrossProfit: number, partsRevenue: number): PartsGrossMarginKpi {
  if (partsGrossProfit < 0 || partsRevenue <= 0) {
    throw new Error('partsGrossProfit must be non-negative and partsRevenue strictly positive');
  }
  const ratePct = Number(((partsGrossProfit / partsRevenue) * 100).toFixed(2));
  return {
    partsGrossProfit,
    partsRevenue,
    ratePct,
    meetsTarget: ratePct >= 26,
  };
}
