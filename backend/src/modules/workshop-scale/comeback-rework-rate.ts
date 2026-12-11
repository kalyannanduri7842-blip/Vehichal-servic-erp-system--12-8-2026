export interface ComebackReworkRateKpi {
  comebackJobs: number;
  totalDelivered: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Monitors warranty rework volume below 2.5% strict workshop limit.
 */
export function computeComebackReworkRate(comebackJobs: number, totalDelivered: number): ComebackReworkRateKpi {
  if (comebackJobs < 0 || totalDelivered <= 0) {
    throw new Error('comebackJobs must be non-negative and totalDelivered strictly positive');
  }
  const ratePct = Number(((comebackJobs / totalDelivered) * 100).toFixed(2));
  return {
    comebackJobs,
    totalDelivered,
    ratePct,
    meetsTarget: ratePct <= 2.5,
  };
}
