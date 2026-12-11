export interface EstimateApprovalSpeedKpi {
  fastApprovals: number;
  sentEstimates: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks percentage of sent WhatsApp/portal quotes approved inside 2h.
 */
export function computeEstimateApprovalSpeed(fastApprovals: number, sentEstimates: number): EstimateApprovalSpeedKpi {
  if (fastApprovals < 0 || sentEstimates <= 0) {
    throw new Error('fastApprovals must be non-negative and sentEstimates strictly positive');
  }
  const ratePct = Number(((fastApprovals / sentEstimates) * 100).toFixed(2));
  return {
    fastApprovals,
    sentEstimates,
    ratePct,
    meetsTarget: ratePct >= 78,
  };
}
