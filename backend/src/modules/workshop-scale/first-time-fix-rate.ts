export interface FirstTimeFixRateKpi {
  firstTimeFixed: number;
  closedJobCards: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures closed repair orders free of 15-day repeat complaints.
 */
export function computeFirstTimeFixRate(firstTimeFixed: number, closedJobCards: number): FirstTimeFixRateKpi {
  if (firstTimeFixed < 0 || closedJobCards <= 0) {
    throw new Error('firstTimeFixed must be non-negative and closedJobCards strictly positive');
  }
  const ratePct = Number(((firstTimeFixed / closedJobCards) * 100).toFixed(2));
  return {
    firstTimeFixed,
    closedJobCards,
    ratePct,
    meetsTarget: ratePct >= 94,
  };
}
