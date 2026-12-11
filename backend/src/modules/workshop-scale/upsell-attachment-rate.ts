export interface UpsellAttachmentRateKpi {
  upsoldJobs: number;
  periodicJobs: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks alignment/AC/coating upsell conversion on periodic jobs.
 */
export function computeUpsellAttachmentRate(upsoldJobs: number, periodicJobs: number): UpsellAttachmentRateKpi {
  if (upsoldJobs < 0 || periodicJobs <= 0) {
    throw new Error('upsoldJobs must be non-negative and periodicJobs strictly positive');
  }
  const ratePct = Number(((upsoldJobs / periodicJobs) * 100).toFixed(2));
  return {
    upsoldJobs,
    periodicJobs,
    ratePct,
    meetsTarget: ratePct >= 38,
  };
}
