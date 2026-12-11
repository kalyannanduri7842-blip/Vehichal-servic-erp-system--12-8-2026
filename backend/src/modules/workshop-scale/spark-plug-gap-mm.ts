export interface SparkPlugGapMmStatus {
  gapMm: number;
  unit: 'mm';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Detects widened electrode gaps causing misfires and coil stress.
 */
export function evaluateSparkPlugGapMm(value: number): SparkPlugGapMmStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('gapMm must be a non-negative finite number');
  }
  if (value >= 1.35) {
    return { gapMm: value, unit: 'mm', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 1.15) {
    return { gapMm: value, unit: 'mm', severity: 'WARNING', actionRequired: false };
  }
  return { gapMm: value, unit: 'mm', severity: 'NORMAL', actionRequired: false };
}
