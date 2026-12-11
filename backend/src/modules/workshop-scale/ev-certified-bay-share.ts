export interface EvCertifiedBayShareKpi {
  immediateHvBays: number;
  incomingEvJobs: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Measures percentage of incoming EVs served immediately on HV bays.
 */
export function computeEvCertifiedBayShare(immediateHvBays: number, incomingEvJobs: number): EvCertifiedBayShareKpi {
  if (immediateHvBays < 0 || incomingEvJobs <= 0) {
    throw new Error('immediateHvBays must be non-negative and incomingEvJobs strictly positive');
  }
  const ratePct = Number(((immediateHvBays / incomingEvJobs) * 100).toFixed(2));
  return {
    immediateHvBays,
    incomingEvJobs,
    ratePct,
    meetsTarget: ratePct >= 90,
  };
}
