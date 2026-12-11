export interface AmcRenewalCaptureKpi {
  renewedAmcs: number;
  expiringAmcs: number;
  ratePct: number;
  meetsTarget: boolean;
}

/**
 * Tracks percentage of expiring AMC owners renewing plans.
 */
export function computeAmcRenewalCapture(renewedAmcs: number, expiringAmcs: number): AmcRenewalCaptureKpi {
  if (renewedAmcs < 0 || expiringAmcs <= 0) {
    throw new Error('renewedAmcs must be non-negative and expiringAmcs strictly positive');
  }
  const ratePct = Number(((renewedAmcs / expiringAmcs) * 100).toFixed(2));
  return {
    renewedAmcs,
    expiringAmcs,
    ratePct,
    meetsTarget: ratePct >= 65,
  };
}
