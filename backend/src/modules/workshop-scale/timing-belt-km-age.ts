export interface TimingBeltKmAgeStatus {
  intervalPctUsed: number;
  unit: '%';
  severity: 'NORMAL' | 'WARNING' | 'CRITICAL';
  actionRequired: boolean;
}

/**
 * Alerts service advisors when odometer nears timing belt snap thresholds.
 */
export function evaluateTimingBeltKmAge(value: number): TimingBeltKmAgeStatus {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('intervalPctUsed must be a non-negative finite number');
  }
  if (value >= 100) {
    return { intervalPctUsed: value, unit: '%', severity: 'CRITICAL', actionRequired: true };
  }
  if (value >= 85) {
    return { intervalPctUsed: value, unit: '%', severity: 'WARNING', actionRequired: false };
  }
  return { intervalPctUsed: value, unit: '%', severity: 'NORMAL', actionRequired: false };
}
